import { useEffect, useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const TEXT_EXT_RE = /\.(txt|md|json|ts|tsx|js|jsx|css|html|xml|svg|csv|yml|yaml|log)$/i;

/**
 * [EN] Displays dropped OS file metadata and renders a live image or text preview when a `File` object is present in `params`.
 * [KO] `params.file`로 전달된 실제 OS 로컬 파일의 메타데이터와 이미지·텍스트 미리보기를 표시합니다.
 */
export default function DroppedFilePanel({
  viewId,
  viewSchema,
  params,
}: RedDokiaViewRenderProps) {
  const file = params?.file instanceof File ? params.file : null;
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [textPreview, setTextPreview] = useState<string | null>(null);

  useEffect(() => {
    setImageUrl(null);
    setTextPreview(null);
    if (!file) return;

    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    }

    if (file.type.startsWith('text/') || TEXT_EXT_RE.test(file.name)) {
      let cancelled = false;
      void file
        .slice(0, 8192)
        .text()
        .then((content) => {
          if (!cancelled) {
            setTextPreview(
              file.size > 8192 ? `${content}\n\n... (truncated at 8 KB)` : content
            );
          }
        });
      return () => {
        cancelled = true;
      };
    }
  }, [file]);

  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title ?? viewId}</h3>
      {!file ? (
        <>
          <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
            <code>onExternalNativeDrop</code> intercepts OS file drops and
            spawns a tab from <code>templateId: &apos;dropped-file&apos;</code>{' '}
            with the dropped <code>File</code> passed in{' '}
            <code>params.file</code>.
          </p>
          <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
            Try dragging any local image, text, JSON, or Markdown file from
            Finder / Explorer onto any docking zone.
          </p>
        </>
      ) : (
        <>
          <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
            Received via <code>onExternalNativeDrop</code> in{' '}
            <code>params.file</code> (<code>{String(params?.mimeType)}</code> ·{' '}
            {String(params?.sizeKb)} KB).
          </p>
          {imageUrl && (
            <img
              src={imageUrl}
              alt={file.name}
              style={{
                maxWidth: '100%',
                maxHeight: 360,
                borderRadius: 6,
                border: '1px solid var(--rd-border)',
                objectFit: 'contain',
              }}
            />
          )}
          {textPreview !== null && (
            <pre
              style={{
                margin: 0,
                padding: '10px 12px',
                borderRadius: 6,
                border: '1px solid var(--rd-border)',
                background: 'var(--rd-group-header-bg)',
                color: 'var(--rd-text-main)',
                maxHeight: 360,
                overflow: 'auto',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                fontSize: 13,
                lineHeight: 1.5,
              }}
            >
              {textPreview}
            </pre>
          )}
          {!imageUrl && textPreview === null && (
            <p style={{ margin: 0, opacity: 0.85 }}>
              Binary file ready ({file.size.toLocaleString()} bytes).
            </p>
          )}
          <p style={{ margin: '10px 0 0', fontSize: 14, opacity: 0.65 }}>
            Try dropping another file onto a split edge or tab bar to open
            additional tabs from <code>templateId: &apos;dropped-file&apos;</code>.
          </p>
        </>
      )}
    </div>
  );
}
