import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Diagnostics panel ('dirty-problems') demonstrating live tab notification badges via `controller.updateView()`.
 * [KO] `controller.updateView()`를 통해 탭 알림 배지 숫자를 실시간으로 갱신하는 진단 패널('dirty-problems')입니다.
 */
export default function DiagnosticsBadgePanel({
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const count =
    typeof viewSpec?.badge === 'number'
      ? viewSpec.badge
      : Number(viewSpec?.badge || 0);

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title">Live Tab Badge Count: {count}</div>
      <div className="rd-panel-body">
        Update tab notification badges dynamically via controller.updateView(&apos;dirty-problems&apos;, &#123; badge &#125;).
      </div>
      <div className="rd-panel-row">
        {/*
          [EN] Increment or clear the tab badge counter dynamically
          [KO] 탭 배지 카운터를 동적으로 증가시키거나 초기화
        */}
        <button
          type="button"
          onClick={() =>
            controller.updateView('dirty-problems', { badge: count + 1 })
          }
          className="rd-panel-btn"
        >
          +1 Diagnostic
        </button>
        <button
          type="button"
          onClick={() =>
            controller.updateView('dirty-problems', { badge: count + 5 })
          }
          className="rd-panel-btn"
        >
          +5 Warnings
        </button>
        <button
          type="button"
          onClick={() => controller.updateView('dirty-problems', { badge: '' })}
          className="rd-panel-btn"
        >
          Clear Badge
        </button>
      </div>
    </div>
  );
}
