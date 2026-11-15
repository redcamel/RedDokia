import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Interactive panel controlling `pinned`, `dirty`, `badge`, and bulk tab close (`closeSavedViews`, `closeOtherViews`).
 * [KO] `pinned`, `dirty`, `badge` 상태 변경 및 일괄 닫기(`closeSavedViews`, `closeOtherViews`)를 제어하는 패널입니다.
 */
export default function TabStateControlPanel({
  viewId,
  groupId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const isPinned = Boolean(viewSpec?.pinned);
  const isDirty = Boolean(viewSpec?.dirty);
  const badge = viewSpec?.badge;
  const hostGroupId = groupId ?? 'center';

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <div className="rd-panel-row">
          <span
            className={`rd-panel-badge rd-panel-pill ${
              isPinned ? 'rd-panel-badge--accent' : ''
            }`}
          >
            pinned: {String(isPinned)}
          </span>
          <span
            className={`rd-panel-badge rd-panel-pill ${
              isDirty ? 'rd-panel-badge--warning' : 'rd-panel-badge--teal'
            }`}
          >
            dirty: {String(isDirty)}
          </span>
          {badge !== undefined && (
            <span className="rd-panel-badge rd-panel-pill rd-panel-badge--accent">
              badge: {String(badge)}
            </span>
          )}
        </div>
      </div>

      <div className="rd-panel-body">
        Pinned tabs stay anchored on the left and dirty tabs display an unsaved dot (●). Calling closeSavedViews(groupId) closes clean tabs while automatically protecting pinned and dirty tabs.
      </div>

      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.togglePinView(viewId)}
        >
          Toggle Pin ({viewId})
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.setViewDirty(viewId, !isDirty)}
        >
          Toggle Dirty ({viewId})
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() =>
            controller.updateView(viewId, { badge: Number(badge ?? 0) + 1 })
          }
        >
          +1 Badge ({viewId})
        </button>
      </div>

      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--primary"
          onClick={() => controller.closeSavedViews(hostGroupId)}
        >
          Close Saved Tabs (closeSavedViews)
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.closeOtherViews(hostGroupId, viewId)}
        >
          Close Others (closeOtherViews)
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.resetLayout()}
        >
          Reopen All Tabs
        </button>
      </div>
    </div>
  );
}
