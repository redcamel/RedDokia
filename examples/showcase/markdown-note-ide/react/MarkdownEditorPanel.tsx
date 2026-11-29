import { useEffect, useMemo, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import {
  getNoteById,
  isNoteDirty,
  saveNoteAsMd,
  setActiveNote,
  subscribeNotes,
  updateNoteContent,
} from '../notesStore';

const MARKED_CDN_URL =
  'https://cdn.jsdelivr.net/npm/marked@15/lib/marked.esm.js';

interface MarkedModule {
  marked: {
    parse: (src: string, options?: Record<string, unknown>) => string;
    use: (ext: Record<string, unknown>) => void;
  };
}

let markedLoaderPromise: Promise<MarkedModule['marked']> | null = null;

function escapeRawHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function loadMarkedOnDemand(): Promise<MarkedModule['marked']> {
  if (!markedLoaderPromise) {
    markedLoaderPromise = import(/* @vite-ignore */ MARKED_CDN_URL).then(
      (mod: MarkedModule) => {
        mod.marked.use({
          gfm: true,
          breaks: true,
          renderer: {
            html(token: string | { text?: string }) {
              const raw = typeof token === 'string' ? token : token?.text ?? '';
              return escapeRawHtml(raw);
            },
          },
        });
        return mod.marked;
      }
    );
  }
  return markedLoaderPromise;
}

/**
 * [EN] Self-contained Markdown document tab with an inline Split Preview / Source Only toggle, on-demand `marked` rendering, and direct Save.
 * [KO] 상단 `Split Preview / Source Only` 토글, 온디맨드 `marked` 실시간 프리뷰, 직접 파일 저장을 한 탭 안에 통합한 마크다운 에디터 패널입니다.
 */
export default function MarkdownEditorPanel({
  viewId,
  viewSchema,
  params,
  active,
  controller,
}: RedDokiaViewRenderProps) {
  const noteId = String(params?.noteId ?? viewId);
  const [, setTick] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [markedApi, setMarkedApi] = useState<MarkedModule['marked'] | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (active) {
      setActiveNote(noteId);
    }
  }, [active, noteId]);

  useEffect(() => {
    if (!showPreview || markedApi) return;
    let cancelled = false;
    loadMarkedOnDemand()
      .then((api) => {
        if (!cancelled) setMarkedApi(() => api);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [showPreview, markedApi]);

  useEffect(() => {
    const sync = () => {
      const current = getNoteById(noteId);
      if (!current) {
        controller.closeView(viewId);
        return;
      }
      controller.updateView(viewId, { dirty: isNoteDirty(noteId) });
      if (viewSchema?.title !== current.title) {
        controller.updateView(viewId, { title: current.title });
      }
      setTick((t) => t + 1);
    };
    sync();
    return subscribeNotes(sync);
  }, [controller, noteId, viewId, viewSchema?.title]);

  const note = getNoteById(noteId);
  const previewHtml = useMemo(() => {
    if (!showPreview || !markedApi || !note) return '';
    return markedApi.parse(note.content);
  }, [showPreview, markedApi, note?.content]);

  if (!note) return null;

  return (
    <div
      onPointerDownCapture={() => setActiveNote(noteId)}
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        padding: 12,
        gap: 10,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
        <button
          type="button"
          aria-pressed={showPreview}
          onClick={() => setShowPreview((prev) => !prev)}
          title={showPreview ? 'Switch to Source Only' : 'Show Split Live Preview'}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            {showPreview && <line x1="12" y1="3" x2="12" y2="21" />}
          </svg>
          <span>{showPreview ? 'Split' : 'Source'}</span>
        </button>

        <button type="button" onClick={() => void saveNoteAsMd(noteId)}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
            <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
            <path d="M7 3v4a1 1 0 0 0 1 1h7" />
          </svg>
          <span>Save</span>
        </button>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: showPreview ? '1fr 1fr' : '1fr',
          gap: 12,
        }}
      >
        <textarea
          value={note.content}
          onFocus={() => setActiveNote(noteId)}
          onChange={(e) => updateNoteContent(noteId, e.target.value)}
          spellCheck={false}
          style={{
            width: '100%',
            height: '100%',
            minHeight: 0,
            padding: '10px 12px',
            boxSizing: 'border-box',
            resize: 'none',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
            lineHeight: 1.6,
          }}
        />

        {showPreview && (
          <div
            style={{
              height: '100%',
              minHeight: 0,
              overflow: 'auto',
              padding: '12px 16px',
              boxSizing: 'border-box',
              borderRadius: 6,
              border: '1px solid var(--rd-border)',
              backgroundColor: 'var(--rd-panel-bg)',
            }}
          >
            {loadError ? (
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{note.content}</pre>
            ) : !markedApi ? (
              <div style={{ fontSize: 13, opacity: 0.7 }}>Loading Markdown renderer…</div>
            ) : (
              <div
                style={{ lineHeight: 1.65 }}
                dangerouslySetInnerHTML={{ __html: previewHtml }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
