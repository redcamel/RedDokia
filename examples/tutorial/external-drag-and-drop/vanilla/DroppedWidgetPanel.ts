/**
 * [EN] Displays payload metadata (`params`) injected when a widget is docked via `startExternalDrag()`.
 * [KO] `startExternalDrag()`로 도킹된 위젯의 메타데이터(`params`)를 표시합니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const DroppedWidgetPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 data-title style="margin: 0 0 8px"></h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        Docked from an external pointer drag via <code>controller.startExternalDrag()</code> using <code>templateId: 'dropped-widget'</code>. The injected <code>params</code> payload is shown below.
      </p>
      <pre data-json style="margin: 0 0 12px; padding: 10px 12px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-group-header-bg); color: var(--rd-text-main); font-size: 13px; line-height: 1.5; overflow: auto"></pre>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try pressing and dragging <strong>Chart Widget</strong> from the top bar onto any edge or center docking zone to spawn more tabs.
      </p>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const jsonEl = container.querySelector<HTMLElement>('[data-json]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    const params = props.params ?? {};
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    jsonEl.textContent = JSON.stringify(params, null, 2);
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default DroppedWidgetPanel;
