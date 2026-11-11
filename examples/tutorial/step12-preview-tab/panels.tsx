import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const FILES = [
  { id: 'prev-file-a', name: 'src/renderer.ts' },
  { id: 'prev-file-b', name: 'src/cameraRig.ts' },
  { id: 'prev-file-c', name: 'shaders/lighting.wgsl' }
];

const fileItemBtnStyle: React.CSSProperties = {
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  minHeight: 36,
  textAlign: 'left',
  fontWeight: 500
};

const pillPreviewStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)'
};

const pillPermanentStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent)'
};

const snippetPreStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  margin: 0,
  overflow: 'auto'
};

const promoteBtnStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  borderColor: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
  alignSelf: 'flex-start'
};

export const PrevFileTreePanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div className="rd-panel-root rd-panel-root--alt">
    <div className="rd-panel-mono-meta">1-CLICK = PREVIEW · 2-CLICK = KEEP OPEN</div>
    <div className="rd-panel-col">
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
          style={fileItemBtnStyle}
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
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <span style={isPreview ? pillPreviewStyle : pillPermanentStyle}>
          {isPreview ? 'PREVIEW (ITALIC)' : 'PERMANENT TAB'}
        </span>
      </div>

      <div className="rd-panel-body">
        {isPreview
          ? 'Single-clicking in the explorer reuses a single italic preview slot without cluttering your tab bar.'
          : 'This document has been promoted to a permanent tab and will stay open when previewing other files.'}
      </div>

      <pre style={snippetPreStyle}>{(viewSpec?.params?.snippet as string) ?? ''}</pre>
      {isPreview && (
        <button
          type="button"
          onClick={() => controller.promotePreviewView(viewId)}
          style={promoteBtnStyle}
        >
          Promote to Permanent Tab
        </button>
      )}
    </div>
  );
};
