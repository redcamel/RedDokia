import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Ephemeral tool panel ('cs-tool-a', 'cs-tool-b') inside a normal group that auto-prunes when all tabs close.
 * [KO] 모든 탭이 닫히면 그룹 자체가 트리에서 자동 제거(Auto-Prune)되는 일반 도구 패널('cs-tool-a', 'cs-tool-b')입니다.
 */
export default function EphemeralToolPanel({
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
          <span className="rd-panel-badge rd-panel-badge--warning">
            NORMAL GROUP · emptyBehavior: &apos;prune&apos;
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          Auto-Pruning Group ({viewId})
        </h4>
        <p className="rd-panel-body">
          Close all tabs in this group and it vanishes automatically (
          {Math.round(width)} × {Math.round(height)}px).
        </p>
      </div>
      {groupId && (
        <div>
          <button
            type="button"
            className="rd-panel-btn"
            onClick={() => controller.closeAllViews(groupId)}
          >
            Close All Tool Tabs (Prune)
          </button>
        </div>
      )}
    </div>
  );
}
