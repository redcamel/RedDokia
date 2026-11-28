import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Copy, FileCode2, X } from 'lucide-react';
import {
  getCachedHighlightedLines,
  highlightCodeLines,
  inferCodeLangFromFilename,
  type HighlightedCodeSpan
} from '../../common/syntaxHighlighter';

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
  onResizePointerDown?: (e: React.PointerEvent<HTMLDivElement>) => void;
  onResizeDoubleClick?: () => void;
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

/**
 * Filters bilingual `[EN]` / `[KO]` comment lines according to the active Playground language
 * and strips the `[EN]` / `[KO]` marker prefix so comments read naturally in the selected language.
 */
function localizeCodeComments(raw: string, lang: PlaygroundLang): string {
  if (!raw.includes('[EN]') && !raw.includes('[KO]')) {
    return raw;
  }
  const dropTag = lang === 'ko' ? '[EN]' : '[KO]';
  const filteredLines: string[] = [];

  for (const line of raw.split(/\r?\n/)) {
    if (line.includes(dropTag)) {
      continue;
    }
    if (line.includes('[EN]') || line.includes('[KO]')) {
      filteredLines.push(line.replace(/\[(EN|KO)\]\s?/, ''));
    } else {
      filteredLines.push(line);
    }
  }

  return filteredLines
    .join('\n')
    .replace(
      /^([ \t]*)\{\/\*\n[ \t]*([^\n]+)\n[ \t]*\*\/\}$/gm,
      '$1{/* $2 */}'
    )
    .replace(
      /^([ \t]*)<!--\n[ \t]*([^\n]+)\n[ \t]*-->$/gm,
      '$1<!-- $2 -->'
    );
}

function renderShikiTokenSpan(
  tok: HighlightedCodeSpan,
  idx: number
): React.ReactNode {
  const isItalic = Boolean(tok.fontStyle && tok.fontStyle & 1);
  const isBold = Boolean(tok.fontStyle && tok.fontStyle & 2);
  return (
    <span
      key={idx}
      style={{
        color: tok.color || '#E5E9F2',
        fontStyle: isItalic ? 'italic' : undefined,
        fontWeight: isBold ? 600 : undefined
      }}
    >
      {tok.content}
    </span>
  );
}

export const CodeInspectorDrawer: React.FC<CodeInspectorDrawerProps> = ({
  open,
  onClose,
  stepTitle,
  lang,
  files,
  framework = 'react',
  onResizePointerDown,
  onResizeDoubleClick
}) => {
  const [activeTab, setActiveTab] = useState<FileTabKey>('index');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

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
      return localizeCodeComments((found?.code || '').trim(), lang);
    }
    const raw =
      activeTab === 'layoutSchema.ts'
        ? files.layoutSchemaTs
        : activeTab === 'viewsSchema.ts'
          ? files.viewsSchemaTs
          : activeTab === 'panels'
            ? files.panelsTsx || ''
            : files.indexTsx;
    return localizeCodeComments(raw.trim(), lang);
  }, [activeTab, files, lang]);

  const lines = useMemo(
    () => (currentCode ? currentCode.split('\n') : []),
    [currentCode]
  );

  const activeFileLabel = getFileTabLabel(
    activeTab,
    framework,
    files?.extraFiles
  );
  const codeLang = useMemo(
    () => inferCodeLangFromFilename(activeFileLabel),
    [activeFileLabel]
  );

  const [asyncTokens, setAsyncTokens] = useState<HighlightedCodeSpan[][] | null>(
    null
  );

  const syncTokens = useMemo(
    () =>
      currentCode ? getCachedHighlightedLines(currentCode, codeLang) : null,
    [currentCode, codeLang]
  );

  useEffect(() => {
    if (!open || !currentCode) {
      setAsyncTokens(null);
      return;
    }
    const cached = getCachedHighlightedLines(currentCode, codeLang);
    if (cached) {
      setAsyncTokens(cached);
      return;
    }
    let cancelled = false;
    void highlightCodeLines(currentCode, codeLang).then(tokens => {
      if (!cancelled) {
        setAsyncTokens(tokens);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [open, currentCode, codeLang]);

  const highlightedLines = syncTokens ?? asyncTokens;

  if (!open) return null;

  const handleCopyCurrent = async () => {
    if (!currentCode) return;
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = null;
        setCopied(false);
      }, 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="pg-code-drawer">
      <div
        className="pg-code-resizer"
        role="separator"
        aria-orientation="vertical"
        title={
          lang === 'ko'
            ? '드래그하여 코드 창 폭 조절 (더블클릭: 기본 크기 복원)'
            : 'Drag to resize code drawer (Double-click to reset width)'
        }
        onPointerDown={onResizePointerDown}
        onDoubleClick={onResizeDoubleClick}
      />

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
              copied
                ? lang === 'ko'
                  ? '복사됨'
                  : 'Copied'
                : lang === 'ko'
                  ? `현재 파일(${activeFileLabel}) 코드 복사`
                  : `Copy active file (${activeFileLabel})`
            }
            aria-label={
              lang === 'ko'
                ? `현재 파일(${activeFileLabel}) 코드 복사`
                : `Copy active file (${activeFileLabel})`
            }
            className={`pg-icon-btn ${copied ? 'pg-icon-btn-copied' : ''}`}
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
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
              {lines.map((line, idx) => {
                const tokenLine = highlightedLines?.[idx];
                return (
                  <tr key={idx}>
                    <td className="pg-code-ln">{idx + 1}</td>
                    <td className="pg-code-line">
                      {tokenLine && tokenLine.length > 0
                        ? tokenLine.map(renderShikiTokenSpan)
                        : line || ' '}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
