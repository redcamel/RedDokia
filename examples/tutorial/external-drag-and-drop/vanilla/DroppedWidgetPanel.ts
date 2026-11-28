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
    <div style="padding: 20px">
      <h3><span data-title></span> (<code data-id></code>)</h3>
      <p data-hint style="display: none">
        Press and drag <strong>Chart Widget</strong> from the top bar onto any edge or center docking zone.
      </p>
      <pre data-json></pre>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const idEl = container.querySelector<HTMLElement>('[data-id]')!;
  const hintEl = container.querySelector<HTMLElement>('[data-hint]')!;
  const jsonEl = container.querySelector<HTMLElement>('[data-json]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    const params = props.params ?? {};
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    idEl.textContent = props.viewId;
    hintEl.style.display = params.source === 'Initial Workspace' ? '' : 'none';
    jsonEl.textContent = JSON.stringify(params, null, 2);
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default DroppedWidgetPanel;
