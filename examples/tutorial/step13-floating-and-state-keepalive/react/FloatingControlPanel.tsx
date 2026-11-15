import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Control deck panel to manage floating windows (`floatView`, `floatGroup`, `toggleFloatingCollapse`, `redockFloatingGroup`).
 * [KO] 플로팅 윈도우 분리(`floatView`, `floatGroup`), 접기(`toggleFloatingCollapse`), 재도킹(`redockFloatingGroup`)을 제어하는 패널입니다.
 */
export default function FloatingControlPanel({
  controller,
  layoutState,
}: RedDokiaViewRenderProps) {
  const floatingGroups = layoutState.floatingGroups ?? [];

  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Floating Window Controls</strong>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--primary"
          onClick={() =>
            controller.floatView('stateful-canvas', {
              left: 60,
              top: 48,
              width: 360,
              height: 250,
            })
          }
        >
          floatView(&apos;stateful-canvas&apos;)
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() =>
            controller.floatGroup('right', {
              left: 110,
              top: 80,
              width: 320,
              height: 220,
            })
          }
        >
          floatGroup(&apos;right&apos;)
        </button>
      </div>

      {floatingGroups.length > 0 ? (
        floatingGroups.map(fg => (
          <div key={fg.id} className="rd-panel-mono-card">
            <div>
              <strong>{fg.id}</strong> · [{fg.views.join(', ')}]
            </div>
            <div className="rd-panel-row" style={{ marginTop: 8 }}>
              <button
                type="button"
                className="rd-panel-btn"
                onClick={() => controller.toggleFloatingCollapse(fg.id)}
              >
                {fg.collapsed ? 'Expand' : 'Roll-up'}
              </button>
              <button
                type="button"
                className="rd-panel-btn"
                onClick={() => controller.redockFloatingGroup(fg.id)}
              >
                Redock
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="rd-panel-body">
          No active floating windows. Click a button above or <code className="rd-panel-inline-code">Alt + Drag</code> a tab!
        </div>
      )}
    </div>
  );
}
