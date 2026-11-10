// Bilingual JSDoc (@ko prefix) extractor for TypeDoc staging and .d.ts sanitization.
import ts from 'typescript';

function extractParamName(lineAfterTag) {
  const m = lineAfterTag.trim().match(/^([a-zA-Z0-9_$[\].]+)/);
  return m ? m[1].replace(/^\[|\]$/g, '').split('=')[0] : '';
}

function parseJsDocSections(innerLines) {
  const sections = [];
  let current = { kind: 'en-summary', tag: '', paramName: '', lines: [] };

  const pushCurrent = () => {
    while (current.lines.length > 0 && current.lines[current.lines.length - 1].trim() === '') {
      current.lines.pop();
    }
    if (current.lines.length > 0 || current.tag) {
      sections.push(current);
    }
  };

  for (const rawLine of innerLines) {
    const trimmed = rawLine.trim();

    // Case 1: @ko @<tag> ...
    const koTagMatch = trimmed.match(/^@ko\s+@([a-zA-Z]+)\b(.*)$/);
    if (koTagMatch) {
      pushCurrent();
      let tagName = koTagMatch[1];
      if (tagName === 'return') tagName = 'returns';
      const rest = koTagMatch[2] || '';
      const paramName = tagName === 'param' ? extractParamName(rest) : '';
      const firstLine = `@${tagName}${rest}`;
      current = {
        kind: 'ko-tag',
        tag: tagName,
        paramName,
        lines: [firstLine]
      };
      continue;
    }

    // Case 2: @ko summary ...
    const koSummaryMatch = trimmed.match(/^@ko(?:\s+(.*))?$/);
    if (koSummaryMatch) {
      pushCurrent();
      const firstText = (koSummaryMatch[1] || '').trim();
      current = {
        kind: 'ko-summary',
        tag: 'ko',
        paramName: '',
        lines: firstText ? [firstText] : []
      };
      continue;
    }

    // Case 3: Standard @<tag> ...
    const stdTagMatch = trimmed.match(/^@([a-zA-Z]+)\b(.*)$/);
    if (stdTagMatch) {
      pushCurrent();
      let tagName = stdTagMatch[1];
      if (tagName === 'return') tagName = 'returns';
      const rest = stdTagMatch[2] || '';
      const isTranslatable =
        tagName === 'remarks' ||
        tagName === 'param' ||
        tagName === 'returns' ||
        tagName === 'defaultValue';
      const paramName = tagName === 'param' ? extractParamName(rest) : '';
      current = {
        kind: isTranslatable ? 'en-tag' : 'shared-tag',
        tag: tagName,
        paramName,
        lines: [`@${tagName}${rest}`]
      };
      continue;
    }

    current.lines.push(rawLine);
  }

  pushCurrent();
  return sections;
}

export function transformJsDocCommentBlock(rawComment, indent, targetLang) {
  if (!rawComment.startsWith('/**') || rawComment.startsWith('/***')) {
    return rawComment;
  }

  const body = rawComment.slice(3, -2);
  const rawLines = body.split(/\r?\n/);
  const innerLines = rawLines.map((line, idx) => {
    let s = line;
    if (idx === 0) {
      return s.replace(/^\s*/, '');
    }
    return s.replace(/^\s*\*\s?/, '');
  });

  while (innerLines.length > 0 && innerLines[0].trim() === '') {
    innerLines.shift();
  }
  while (innerLines.length > 0 && innerLines[innerLines.length - 1].trim() === '') {
    innerLines.pop();
  }

  if (innerLines.length === 0) return rawComment;

  const sections = parseJsDocSections(innerLines);
  const hasKoSummary = sections.some(s => s.kind === 'ko-summary');
  const koTagKeys = new Set(
    sections
      .filter(s => s.kind === 'ko-tag')
      .map(s => (s.tag === 'param' ? `param:${s.paramName}` : s.tag))
  );

  const selected = [];
  for (const sec of sections) {
    if (targetLang === 'en') {
      if (sec.kind === 'ko-summary' || sec.kind === 'ko-tag') continue;
      selected.push(sec);
    } else {
      if (sec.kind === 'en-summary') {
        if (!hasKoSummary) selected.push(sec);
        continue;
      }
      if (sec.kind === 'en-tag') {
        const key = sec.tag === 'param' ? `param:${sec.paramName}` : sec.tag;
        if (!koTagKeys.has(key)) selected.push(sec);
        continue;
      }
      selected.push(sec);
    }
  }

  const outLines = [];
  selected.forEach((sec, idx) => {
    if (idx > 0 && (sec.tag === 'remarks' || sec.tag === 'example' || (sec.tag === 'param' && selected[idx - 1]?.tag !== 'param'))) {
      outLines.push('');
    }
    for (const l of sec.lines) {
      outLines.push(l);
    }
  });

  if (outLines.length === 0) return '';
  if (outLines.length === 1 && !outLines[0].startsWith('@') && outLines[0].length <= 78) {
    return `/** ${outLines[0]} */`;
  }

  const formatted = [
    '/**',
    ...outLines.map(l => (l === '' ? `${indent} *` : `${indent} * ${l}`)),
    `${indent} */`
  ];
  return formatted.join('\n');
}

export function transformSourceJsDoc(filePath, sourceText, targetLang) {
  const isTsx = filePath.endsWith('.tsx');
  const sf = ts.createSourceFile(
    filePath,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    isTsx ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  );

  const jsDocRanges = new Map();

  function collectLeading(pos) {
    const ranges = ts.getLeadingCommentRanges(sourceText, pos);
    if (!ranges) return;
    for (const r of ranges) {
      if (
        r.kind === ts.SyntaxKind.MultiLineCommentTrivia &&
        sourceText.slice(r.pos, r.pos + 3) === '/**'
      ) {
        jsDocRanges.set(`${r.pos}:${r.end}`, r);
      }
    }
  }

  function visit(node) {
    collectLeading(node.getFullStart());
    ts.forEachChild(node, visit);
  }
  visit(sf);

  const sorted = [...jsDocRanges.values()].sort((a, b) => a.pos - b.pos);
  if (sorted.length === 0) return sourceText;

  let out = '';
  let cursor = 0;
  for (const r of sorted) {
    out += sourceText.slice(cursor, r.pos);
    const lineStart = sourceText.lastIndexOf('\n', r.pos - 1) + 1;
    const indentMatch = sourceText.slice(lineStart, r.pos).match(/^[ \t]*/);
    const indent = indentMatch ? indentMatch[0] : '';
    const raw = sourceText.slice(r.pos, r.end);
    out += transformJsDocCommentBlock(raw, indent, targetLang);
    cursor = r.end;
  }
  out += sourceText.slice(cursor);
  return out;
}
