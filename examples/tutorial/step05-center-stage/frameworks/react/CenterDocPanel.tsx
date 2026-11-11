import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Protected CenterStage document panel ('cs-doc-1', 'cs-doc-2') that reveals `renderEmptyCenter` when all tabs close.
 * [KO] 모든 문서 탭을 닫아도 영역이 유지되며 `renderEmptyCenter` 웰컴 화면을 노출하는 중앙 문서 패널('cs-doc-1', 'cs-doc-2')입니다.
 */
export default function CenterDocPanel({
  viewId,
  groupId,
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            PROTECTED · centerStage: true
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          CenterStage Document ({viewId})
        </h4>
        <p className="rd-panel-body">
          Closing every document tab keeps this stage alive and renders custom{' '}
          <code className="rd-panel-inline-code">renderEmptyCenter</code> (
          {Math.round(width)} × {Math.round(height)}px).
        </p>
      </div>
      <div className="rd-panel-row">
        {groupId && (
          <button
            type="button"
            className="rd-panel-btn"
            onClick={() => controller.closeAllViews(groupId)}
          >
            Close All Center Tabs
          </button>
        )}
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.resetLayout()}
        >
          Reset Layout
        </button>
      </div>
    </div>
  );
}
