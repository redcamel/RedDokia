import React, { useMemo, useState } from 'react';
import { Check, Code2, Copy, Cpu, FileCode2, X } from 'lucide-react';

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
  specBadge?: string;
  atomicFeature: string;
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
  'new'
]);

const TOKEN_REGEX =
  /(\/\/.*$|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b[A-Za-z_$][A-Za-z0-9_$]*\b|\b\d+(?:\.\d+)?\b)/gm;

function renderHighlightedLine(line: string): React.ReactNode {
  if (!line) return ' ';
  const trimmed = line.trimStart();
  if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
    return <span className="text-[#6C7689] italic">{line}</span>;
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
        <span key={idx} className="text-[#6C7689] italic">
          {token}
        </span>
      );
    } else if (
      token.startsWith("'") ||
      token.startsWith('"') ||
      token.startsWith('`')
    ) {
      parts.push(
        <span key={idx} className="text-[#6EE7B7]">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      parts.push(
        <span key={idx} className="text-[#FBBF24]">
          {token}
        </span>
      );
    } else if (TS_KEYWORD_SET.has(token)) {
      parts.push(
        <span key={idx} className="text-[#82B1FF] font-medium">
          {token}
        </span>
      );
    } else if (/^[A-Z]/.test(token)) {
      parts.push(
        <span key={idx} className="text-[#5CEBF2]">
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
  specBadge,
  atomicFeature,
  files
}) => {
  const [activeTab, setActiveTab] = useState<FileTabKey>('layoutSchema.ts');
  const [copied, setCopied] = useState(false);

  const availableTabs = useMemo<FileTabKey[]>(
    () =>
      files.panelsTsx
        ? ['layoutSchema.ts', 'viewsSchema.ts', 'panels.tsx', 'index.tsx']
        : ['layoutSchema.ts', 'viewsSchema.ts', 'index.tsx'],
    [files.panelsTsx]
  );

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

  const lines = useMemo(() => currentCode.split('\n'), [currentCode]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="pg-code-drawer">
      {/* Header */}
      <div className="pg-code-header">
        <div className="flex items-center gap-2.5 min-w-0">
          <Code2 className="w-4 h-4 text-[#00CDD7] shrink-0" />
          <div className="truncate flex items-center gap-2">
            <span className="pg-code-title">{stepTitle}</span>
            {specBadge && (
              <span className="pg-badge-spec">
                <Cpu className="w-3.5 h-3.5" />
                <span>{specBadge}</span>
              </span>
            )}
            <span className="text-[12px] font-mono text-[#70A7FF] truncate">
              {atomicFeature}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          title="코드 인스펙터 닫기"
          className="pg-icon-btn cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* File Tabs & Copy Button */}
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
                <FileCode2 className="w-3.5 h-3.5" />
                <span>{tab}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11.5px] font-mono tabular-nums text-[#8A93A6]">
            {lines.length}L
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className={`h-7 px-2.5 rounded-[6px] text-[12px] font-medium flex items-center gap-1.5 border transition-all cursor-pointer shrink-0 ${
              copied
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                : 'bg-[#181B22] hover:bg-[#232731] border-[#2B2E37] text-[#DFE1E5]'
            }`}
          >
            {copied ? (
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
        </div>
      </div>

      {/* Source Code Content with Line Numbers */}
      <div className="pg-code-body">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-[#151821]">
                <td className="pg-code-lineno">{idx + 1}</td>
                <td className="pr-3 whitespace-pre text-[#E5E9F2]">
                  {renderHighlightedLine(line)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
