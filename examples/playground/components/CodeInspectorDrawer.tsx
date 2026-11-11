import React, { useEffect, useMemo, useState } from 'react';
import { Check, Code2, Copy, FileCode2, X } from 'lucide-react';

export type PlaygroundLang = 'ko' | 'en';
export type PlaygroundFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface StepExtraFile {
  label: string;
  code: string;
}

export interface StepSourceFiles {
  layoutSchemaTs: string;
  viewsSchemaTs: string;
  panelsTsx?: string;
  extraFiles?: StepExtraFile[];
  indexTsx: string;
}

export interface CodeInspectorDrawerProps {
  open: boolean;
  onClose: () => void;
  stepTitle: string;
  lang: PlaygroundLang;
  files: StepSourceFiles | null;
  framework?: PlaygroundFramework;
}

type FileTabKey =
  | 'index'
  | 'layoutSchema.ts'
  | 'viewsSchema.ts'
  | 'panels'
  | `extra:${number}`;

function getFileTabLabel(
  tab: FileTabKey,
  fw: PlaygroundFramework,
  extraFiles?: StepExtraFile[]
): string {
  if (tab === 'index') {
    if (fw === 'react') return 'index.tsx';
    if (fw === 'vue') return 'App.vue';
    if (fw === 'svelte') return 'App.svelte';
    return 'index.ts';
  }
  if (tab === 'panels') {
    if (fw === 'react') return 'panels.tsx';
    return 'panels.ts';
  }
  if (tab.startsWith('extra:')) {
    const idx = Number(tab.slice('extra:'.length));
    return extraFiles?.[idx]?.label ?? tab;
  }
  return tab;
}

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
  'default',
  'satisfies'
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
        <span key={idx} style={{ color: '#fdb48d' }}>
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
  files,
  framework = 'react'
}) => {
  const [activeTab, setActiveTab] = useState<FileTabKey>('index');
  const [copied, setCopied] = useState(false);

  const availableTabs = useMemo<FileTabKey[]>(() => {
    const tabs: FileTabKey[] = ['index', 'layoutSchema.ts', 'viewsSchema.ts'];
    if (files?.panelsTsx) {
      tabs.push('panels');
    }
    if (files?.extraFiles) {
      for (let i = 0; i < files.extraFiles.length; i++) {
        tabs.push(`extra:${i}`);
      }
    }
    return tabs;
  }, [files?.panelsTsx, files?.extraFiles]);

  useEffect(() => {
    if (!availableTabs.includes(activeTab)) {
      setActiveTab('index');
    }
  }, [availableTabs, activeTab]);

  const currentCode = useMemo(() => {
    if (!files) return '';
    if (activeTab.startsWith('extra:')) {
      const idx = Number(activeTab.slice('extra:'.length));
      const found = files.extraFiles?.[idx];
      return (found?.code || '').trim();
    }
    const raw =
      activeTab === 'layoutSchema.ts'
        ? files.layoutSchemaTs
        : activeTab === 'viewsSchema.ts'
          ? files.viewsSchemaTs
          : activeTab === 'panels'
            ? files.panelsTsx || ''
            : files.indexTsx;
    return raw.trim();
  }, [activeTab, files]);

  const lines = useMemo(
    () => (currentCode ? currentCode.split('\n') : []),
    [currentCode]
  );

  if (!open) return null;

  const handleCopyCurrent = async () => {
    if (!currentCode) return;
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const showTabIcons = availableTabs.length <= 5;

  return (
    <div className="pg-code-drawer">

      <div className="pg-code-header">
        <div className="pg-code-header-left">
          <Code2 size={16} className="pg-key-icon pg-shrink-0" />
          <span className="pg-code-title">{stepTitle}</span>
        </div>

        <div className="pg-code-header-actions">
          <span className="pg-code-lines-badge">{lines.length}L</span>
          <button
            type="button"
            disabled={!currentCode}
            onClick={handleCopyCurrent}
            title={
              lang === 'ko'
                ? `현재 파일(${activeTab}) 코드 복사`
                : `Copy active file (${activeTab})`
            }
            className={`pg-code-copy-btn ${
              copied ? 'pg-code-copy-btn-copied' : ''
            }`}
          >
            {copied ? (
              <>
                <Check size={14} className="pg-shrink-0" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={14} className="pg-shrink-0" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            title={lang === 'ko' ? '코드 인스펙터 닫기' : 'Close code inspector'}
            className="pg-icon-btn"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="pg-code-toolbar">
        <div className="pg-code-tabs">
          {availableTabs.map(tab => {
            const isTabActive = activeTab === tab;
            const tabLabel = getFileTabLabel(tab, framework, files?.extraFiles);
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`pg-code-tab ${
                  isTabActive ? 'pg-code-tab-active' : ''
                }`}
              >
                {showTabIcons && (
                  <FileCode2 size={14} className="pg-shrink-0" />
                )}
                <span>{tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pg-code-body">
        {!files ? (
          <div className="pg-code-loading">
            {lang === 'ko' ? '소스 코드 불러오는 중...' : 'Loading source files...'}
          </div>
        ) : (
          <table className="pg-code-table">
            <tbody>
              {lines.map((line, idx) => (
                <tr key={idx}>
                  <td className="pg-code-ln">{idx + 1}</td>
                  <td className="pg-code-line">{renderHighlightedLine(line)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
