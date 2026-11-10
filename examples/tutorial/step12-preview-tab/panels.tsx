import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const FILES = [
  { id: 'prev-file-a', name: 'src/renderer.ts' },
  { id: 'prev-file-b', name: 'src/cameraRig.ts' },
  { id: 'prev-file-c', name: 'shaders/lighting.wgsl' }
];

const fileItemBtnStyle: React.CSSProperties = {
  ...panelStyles.btnMono,
  minHeight: 36,
  textAlign: 'left',
  fontWeight: 500
};

const pillPreviewStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-accent-teal)'
};

const pillPermanentStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-accent)'
};

const snippetPreStyle: React.CSSProperties = {
  ...panelStyles.monoCard,
  margin: 0,
  overflow: 'auto'
};

const promoteBtnStyle: React.CSSProperties = {
  ...panelStyles.btnPrimary,
  alignSelf: 'flex-start'
};

export const PrevFileTreePanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div style={panelStyles.rootAlt}>
    <div style={panelStyles.monoMeta}>1-CLICK = PREVIEW · 2-CLICK = KEEP OPEN</div>
    <div style={panelStyles.col}>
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
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <span style={panelStyles.title}>{viewSpec?.title ?? viewId}</span>
        <span style={isPreview ? pillPreviewStyle : pillPermanentStyle}>
          {isPreview ? 'PREVIEW (ITALIC)' : 'PERMANENT TAB'}
        </span>
      </div>

      <div style={panelStyles.body}>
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
