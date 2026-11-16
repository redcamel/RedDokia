import type { RedDokiaViewRenderProps } from 'reddokia';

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
    <div style={{ padding: 20 }}>
      <h3>Floating Control</h3>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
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
          onClick={() =>
            controller.floatGroup('rightTopEdgeBar', {
              left: 110,
              top: 80,
              width: 320,
              height: 220,
            })
          }
        >
          floatGroup(&apos;rightTopEdgeBar&apos;)
        </button>
      </div>

      <ul>
        {floatingGroups.length > 0 ? (
          floatingGroups.map(fg => (
            <li key={fg.id}>
              <strong>{fg.id}</strong> · [{fg.views.join(', ')}]{' '}
              <button
                type="button"
                onClick={() => controller.toggleFloatingCollapse(fg.id)}
              >
                {fg.collapsed ? 'Expand' : 'Roll-up'}
              </button>{' '}
              <button
                type="button"
                onClick={() => controller.redockFloatingGroup(fg.id)}
              >
                Redock
              </button>
            </li>
          ))
        ) : (
          <li>
            No active floating windows — click a button above or{' '}
            <code>Alt + Drag</code> a tab
          </li>
        )}
      </ul>
    </div>
  );
}
