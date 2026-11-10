import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const FILES = [
  { id: 'prev-file-a', name: 'src/renderer.ts' },
  { id: 'prev-file-b', name: 'src/cameraRig.ts' },
  { id: 'prev-file-c', name: 'shaders/lighting.wgsl' }
];

const treeRootStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 18,
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  overflow: 'auto'
};

const fileBtnStyle: React.CSSProperties = {
  minHeight: 36,
  textAlign: 'left',
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  fontWeight: 500,
  cursor: 'pointer'
};

const docRootStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 20,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  overflow: 'auto'
};

export const PrevFileTreePanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div style={treeRootStyle}>
    <div
      style={{
        fontSize: 12,
        fontWeight: 600,
        fontFamily: 'var(--rd-font-mono)',
        color: 'var(--rd-text-muted)'
      }}
    >
      1-CLICK = PREVIEW · 2-CLICK = KEEP OPEN
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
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
          style={fileBtnStyle}
        >
          {file.name}
        </button>
      ))}
    </div>
  </div>
);

export const PrevDocumentPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const isPreview = Boolean(viewSpec?.preview);
  return (
    <div style={docRootStyle}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <span
          style={{
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: '-0.015em',
            lineHeight: 1.35
          }}
        >
          {viewSpec?.title ?? viewId}
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 26,
            boxSizing: 'border-box',
            padding: '4px 10px',
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 600,
            fontFamily: 'var(--rd-font-mono)',
            border: '1px solid var(--rd-border)',
            color: isPreview ? 'var(--rd-accent-teal)' : 'var(--rd-accent)'
          }}
        >
          {isPreview ? 'PREVIEW (ITALIC)' : 'PERMANENT TAB'}
        </span>
      </div>

      <div style={{ fontSize: 14, color: 'var(--rd-text-muted)', lineHeight: 1.6 }}>
        {isPreview
          ? 'Single-clicking in the explorer reuses a single italic preview slot without cluttering your tab bar.'
          : 'This document has been promoted to a permanent tab and will stay open when previewing other files.'}
      </div>

      <pre
        style={{
          margin: 0,
          padding: '14px 16px',
          borderRadius: 10,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 13,
          lineHeight: 1.65,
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
            minHeight: 34,
            padding: '8px 14px',
            borderRadius: 8,
            border: '1px solid var(--rd-accent)',
            background: 'var(--rd-accent)',
            color: '#ffffff',
            fontSize: 13,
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
