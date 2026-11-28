/**
 * [EN] Displays dropped OS file or HTML5 asset metadata (`params`) received via `onExternalNativeDrop`.
 * [KO] `onExternalNativeDrop`으로 드롭된 OS 파일 또는 HTML5 에셋의 메타데이터(`params`)를 표시합니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const DroppedFilePanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3><span data-title></span> (<code data-id></code>)</h3>
      <p data-hint style="display: none">
        Drop any file from your OS explorer or drag <strong>Asset_Scene.glb</strong> from the top bar onto any docking zone.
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

export default DroppedFilePanel;
