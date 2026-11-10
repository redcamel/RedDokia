import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const FILES = [
  { id: 'prev-file-a', name: 'src/renderer.ts' },
  { id: 'prev-file-b', name: 'src/cameraRig.ts' },
  { id: 'prev-file-c', name: 'shaders/lighting.wgsl' }
];

export const PrevFileTreePanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div
    style={{
      height: '100%',
      boxSizing: 'border-box',
      padding: 12,
      background: 'var(--rd-panel-bg)',
      color: 'var(--rd-text-main)',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }}
  >
    <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-text-muted)' }}>
      1-CLICK = PREVIEW · 2-CLICK = KEEP OPEN
    </div>
    {FILES.map(file => (
      <button
        key={file.id}
        type="button"
        onClick={() =>
          controller.openView(file.id, { targetGroupId: 'prev-editor-stage', preview: true })
        }
        onDoubleClick={() => {
          controller.openView(file.id, { targetGroupId: 'prev-editor-stage', preview: false });
          controller.promotePreviewView(file.id);
        }}
        style={{
          textAlign: 'left',
          padding: '8px 10px',
          borderRadius: 6,
          border: '1px solid var(--rd-border)',
          background: 'var(--rd-group-header-bg)',
          color: 'var(--rd-text-main)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 12,
          cursor: 'pointer'
        }}
      >
        {file.name}
      </button>
    ))}
  </div>
);

export const PrevDocumentPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const isPreview = Boolean(viewSpec?.preview);
  return (
    <div
      style={{
        height: '100%',
        boxSizing: 'border-box',
        padding: 16,
        background: 'var(--rd-editor-bg)',
        color: 'var(--rd-text-main)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontWeight: 700, fontSize: 14 }}>{viewSpec?.title ?? viewId}</span>
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 999,
            fontSize: 11,
            fontFamily: 'var(--rd-font-mono)',
            border: '1px solid var(--rd-border)',
            color: isPreview ? 'var(--rd-accent-teal)' : 'var(--rd-accent)'
          }}
        >
          {isPreview ? 'PREVIEW (ITALIC)' : 'PERMANENT TAB'}
        </span>
      </div>
      <pre
        style={{
          margin: 0,
          padding: 12,
          borderRadius: 8,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 12,
          overflow: 'auto'
        }}
      >
        {(viewSpec?.params?.snippet as string) ?? ''}
      </pre>
      {isPreview && (
        <button
          type="button"
          onClick={() => controller.promotePreviewView(viewId)}
          style={{
            alignSelf: 'flex-start',
            padding: '6px 12px',
            borderRadius: 6,
            border: '1px solid var(--rd-accent)',
            background: 'var(--rd-accent)',
            color: '#ffffff',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Promote to Permanent Tab
        </button>
      )}
    </div>
  );
};
