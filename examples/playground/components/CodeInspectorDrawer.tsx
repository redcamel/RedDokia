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

  const coreTabs = useMemo<FileTabKey[]>(
    () => ['index', 'layoutSchema.ts', 'viewsSchema.ts'],
    []
  );

  const panelOptions = useMemo<{ key: FileTabKey; label: string }[]>(() => {
    if (files?.extraFiles && files.extraFiles.length > 0) {
      return files.extraFiles.map((extra, idx) => ({
        key: `extra:${idx}` as FileTabKey,
        label: extra.label
      }));
    }
    if (files?.panelsTsx) {
      return [
        {
          key: 'panels',
          label: framework === 'react' ? 'panels.tsx' : 'panels.ts'
        }
      ];
    }
    return [];
  }, [files?.extraFiles, files?.panelsTsx, framework]);

  const [selectedPanelKey, setSelectedPanelKey] = useState<FileTabKey>('extra:0');

  useEffect(() => {
    if (panelOptions.length === 0) return;
    if (!panelOptions.some(opt => opt.key === selectedPanelKey)) {
      setSelectedPanelKey(panelOptions[0].key);
    }
  }, [panelOptions, selectedPanelKey]);

  useEffect(() => {
    const allValidKeys = new Set<FileTabKey>([
      ...coreTabs,
      ...panelOptions.map(o => o.key)
    ]);
    if (!allValidKeys.has(activeTab)) {
      setActiveTab('index');
    }
  }, [coreTabs, panelOptions, activeTab]);

  const isPanelActive =
    activeTab === 'panels' || activeTab.startsWith('extra:');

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

  const activeFileLabel = getFileTabLabel(
    activeTab,
    framework,
    files?.extraFiles
  );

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
                ? `현재 파일(${activeFileLabel}) 코드 복사`
                : `Copy active file (${activeFileLabel})`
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
          {coreTabs.map(tab => {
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
                <FileCode2 size={14} className="pg-shrink-0" />
                <span>{tabLabel}</span>
              </button>
            );
          })}
        </div>

        {panelOptions.length > 0 && (
          <div
            className={`pg-code-panel-row ${
              isPanelActive ? 'pg-code-panel-row-active' : ''
            }`}
          >
            <button
              type="button"
              className="pg-code-panel-trigger"
              onClick={() => setActiveTab(selectedPanelKey)}
            >
              <FileCode2 size={14} className="pg-shrink-0" />
              <span>{lang === 'ko' ? '패널 파일' : 'Panel File'}</span>
            </button>

            <select
              aria-label={lang === 'ko' ? '패널 파일 선택' : 'Select panel file'}
              className="pg-code-panel-select"
              value={isPanelActive ? activeTab : selectedPanelKey}
              onFocus={() => {
                if (!isPanelActive) {
                  setActiveTab(selectedPanelKey);
                }
              }}
              onClick={() => {
                if (!isPanelActive) {
                  setActiveTab(selectedPanelKey);
                }
              }}
              onChange={e => {
                const nextKey = e.target.value as FileTabKey;
                setSelectedPanelKey(nextKey);
                setActiveTab(nextKey);
              }}
            >
              {panelOptions.map(opt => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}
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
