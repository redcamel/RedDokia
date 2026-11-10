import React, { useEffect, useMemo, useState } from 'react';
import { Check, Code2, Copy, FileCode2, Files, X } from 'lucide-react';

export type PlaygroundLang = 'ko' | 'en';

export interface StepSourceFiles {
  layoutSchemaTs: string;
  viewsSchemaTs: string;
  panelsTsx?: string;
  indexTsx: string;
}

export interface CodeInspectorDrawerProps {
  open: boolean;
  onClose: () => void;
  stepTitle: string;
  lang: PlaygroundLang;
  files: StepSourceFiles;
}

type FileTabKey =
  | 'layoutSchema.ts'
  | 'viewsSchema.ts'
  | 'panels.tsx'
  | 'index.tsx';

const TS_KEYWORD_SET = new Set([
  'import',
  'from',
  'export',
  'const',
  'let',
  'var',
  'function',
  'return',
  'type',
  'interface',
  'if',
  'else',
  'true',
  'false',
  'null',
  'undefined',
  'async',
  'await',
  'new',
  'default'
]);

const TOKEN_REGEX =
  /(\/\/.*$|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b[A-Za-z_$][A-Za-z0-9_$]*\b|\b\d+(?:\.\d+)?\b)/gm;

function renderHighlightedLine(line: string): React.ReactNode {
  if (!line) return ' ';
  const trimmed = line.trimStart();
  if (
    trimmed.startsWith('//') ||
    trimmed.startsWith('/*') ||
    trimmed.startsWith('*')
  ) {
    return <span style={{ color: '#6C7689', fontStyle: 'italic' }}>{line}</span>;
  }

  const parts: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  TOKEN_REGEX.lastIndex = 0;

  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    const idx = match.index;
    if (idx > lastIdx) {
      parts.push(line.slice(lastIdx, idx));
    }
    const token = match[0];
    if (token.startsWith('//')) {
      parts.push(
        <span key={idx} style={{ color: '#6C7689', fontStyle: 'italic' }}>
          {token}
        </span>
      );
    } else if (
      token.startsWith("'") ||
      token.startsWith('"') ||
      token.startsWith('`')
    ) {
      parts.push(
        <span key={idx} style={{ color: '#6EE7B7' }}>
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      parts.push(
        <span key={idx} style={{ color: '#FBBF24' }}>
          {token}
        </span>
      );
    } else if (TS_KEYWORD_SET.has(token)) {
      parts.push(
        <span key={idx} style={{ color: '#82B1FF', fontWeight: 500 }}>
          {token}
        </span>
      );
    } else if (/^[A-Z]/.test(token)) {
      parts.push(
        <span key={idx} style={{ color: '#5CEBF2' }}>
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }
    lastIdx = idx + token.length;
  }

  if (lastIdx < line.length) {
    parts.push(line.slice(lastIdx));
  }

  return parts;
}

export const CodeInspectorDrawer: React.FC<CodeInspectorDrawerProps> = ({
  open,
  onClose,
  stepTitle,
  lang,
  files
}) => {
  const [activeTab, setActiveTab] = useState<FileTabKey>('layoutSchema.ts');
  const [copiedMode, setCopiedMode] = useState<'single' | 'all' | null>(null);

  const availableTabs = useMemo<FileTabKey[]>(
    () =>
      files.panelsTsx
        ? ['layoutSchema.ts', 'viewsSchema.ts', 'panels.tsx', 'index.tsx']
        : ['layoutSchema.ts', 'viewsSchema.ts', 'index.tsx'],
    [files.panelsTsx]
  );

  useEffect(() => {
    if (!availableTabs.includes(activeTab)) {
      setActiveTab('layoutSchema.ts');
    }
  }, [availableTabs, activeTab]);

  const currentCode = useMemo(() => {
    const raw =
      activeTab === 'layoutSchema.ts'
        ? files.layoutSchemaTs
        : activeTab === 'viewsSchema.ts'
          ? files.viewsSchemaTs
          : activeTab === 'panels.tsx'
            ? files.panelsTsx || ''
            : files.indexTsx;
    return raw.trim();
  }, [activeTab, files]);

  const allFilesBundle = useMemo(() => {
    const sections: Array<[string, string]> = [
      ['layoutSchema.ts', files.layoutSchemaTs.trim()],
      ['viewsSchema.ts', files.viewsSchemaTs.trim()]
    ];
    if (files.panelsTsx) {
      sections.push(['panels.tsx', files.panelsTsx.trim()]);
    }
    sections.push(['index.tsx', files.indexTsx.trim()]);
    return sections
      .map(
        ([name, content]) =>
          `// ============================================================================\n// File: ${name}\n// ============================================================================\n${content}`
      )
      .join('\n\n');
  }, [files]);

  const lines = useMemo(() => currentCode.split('\n'), [currentCode]);

  if (!open) return null;

  const copyText = async (text: string, mode: 'single' | 'all') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      window.setTimeout(() => setCopiedMode(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="pg-code-drawer">
      {/* Header: Title on Left, Line Count + Copy + Copy All + Close on Right */}
      <div className="pg-code-header">
        <div className="pg-code-header-left">
          <Code2 className="w-4 h-4 text-[#00CDD7] shrink-0" />
          <span className="pg-code-title">{stepTitle}</span>
        </div>

        <div className="pg-code-header-actions">
          <span className="pg-code-lines-badge">{lines.length}L</span>
          <button
            type="button"
            onClick={() => copyText(currentCode, 'single')}
            title={
              lang === 'ko'
                ? `현재 파일(${activeTab}) 코드 복사`
                : `Copy active file (${activeTab})`
            }
            className={`pg-code-copy-btn cursor-pointer ${
              copiedMode === 'single' ? 'pg-code-copy-btn-copied' : ''
            }`}
          >
            {copiedMode === 'single' ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 shrink-0" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => copyText(allFilesBundle, 'all')}
            title={
              lang === 'ko'
                ? '4개 파일 전체 번들 한 번에 복사 (Standalone Ready)'
                : 'Copy all 4 files as a standalone bundle'
            }
            className={`pg-code-copy-btn pg-code-copy-all-btn cursor-pointer ${
              copiedMode === 'all' ? 'pg-code-copy-btn-copied' : ''
            }`}
          >
            {copiedMode === 'all' ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>All Copied</span>
              </>
            ) : (
              <>
                <Files className="w-3.5 h-3.5 shrink-0" />
                <span>Copy All</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            title={lang === 'ko' ? '코드 인스펙터 닫기' : 'Close code inspector'}
            className="pg-icon-btn cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Full-Width 4-File Tabs */}
      <div className="pg-code-toolbar">
        <div className="pg-code-tabs">
          {availableTabs.map(tab => {
            const isTabActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`pg-code-tab cursor-pointer ${
                  isTabActive ? 'pg-code-tab-active' : ''
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                <span>{tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Source Code Content with Line Numbers */}
      <div className="pg-code-body">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="pg-code-row">
                <td className="pg-code-lineno">{idx + 1}</td>
                <td className="pg-code-cell">{renderHighlightedLine(line)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
