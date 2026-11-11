import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const FILES = [
  { id: 'prev-file-a', name: 'src/renderer.ts' },
  { id: 'prev-file-b', name: 'src/cameraRig.ts' },
  { id: 'prev-file-c', name: 'shaders/lighting.wgsl' },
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
  fontWeight: 500,
};

/**
 * [EN] File explorer panel ('prev-file-tree'): single-click opens in preview mode; double-click promotes to permanent.
 * [KO] 파일 탐색기 패널('prev-file-tree'): 단일 클릭 시 프리뷰 모드로 열고, 더블 클릭 시 영구 탭으로 승격합니다.
 */
export default function PrevFileTreePanel({
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--alt">
      <div className="rd-panel-mono-meta">
        1-CLICK = PREVIEW · 2-CLICK = KEEP OPEN
      </div>
      <div className="rd-panel-col">
        {FILES.map(file => (
          <button
            key={file.id}
            type="button"
            // [EN] Single-click reuses the transient italic preview tab slot
            // [KO] 단일 클릭 시 이탤릭체 임시 프리뷰 탭 슬롯을 재사용하여 열기
            onClick={() =>
              controller.openView(file.id, {
                targetGroupId: 'prev-editor-stage',
                preview: true,
              })
            }
            // [EN] Double-click promotes the view to a permanent tab
            // [KO] 더블 클릭 시 해당 뷰를 영구 탭으로 즉시 승격
            onDoubleClick={() => {
              controller.openView(file.id, {
                targetGroupId: 'prev-editor-stage',
                preview: false,
              });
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
}
