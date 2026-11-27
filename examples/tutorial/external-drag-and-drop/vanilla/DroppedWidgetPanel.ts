/**
 * [EN] Displays payload metadata (`source`, `kind`, `label`, `sizeKb`) injected when dropped via `startExternalDrag` or `onExternalNativeDrop`.
 * [KO] `startExternalDrag` 또는 `onExternalNativeDrop`으로 드롭된 위젯/파일의 메타데이터(`params`)를 표시합니다.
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
      <div
        data-drop-hint
        style="
          display: none;
          margin-bottom: 14px;
          padding: 12px 14px;
          border-radius: 8px;
          border: 1px dashed var(--rd-accent);
          background: rgba(99, 102, 241, 0.08);
        "
      >
        <strong>Drop here to dock a new tab:</strong> drag any chip from the top
        <code>External Palette</code> (press &amp; drag, don't just click) or drop a
        real file from your OS file explorer.
      </div>
      <ul>
        <li>Source: <strong data-source></strong></li>
        <li>Kind: <strong data-kind></strong></li>
        <li>Label: <strong data-label></strong></li>
        <li data-size-row style="display: none">Size: <strong data-size></strong></li>
      </ul>
      <pre data-json></pre>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const idEl = container.querySelector<HTMLElement>('[data-id]')!;
  const dropHintEl = container.querySelector<HTMLElement>('[data-drop-hint]')!;
  const sourceEl = container.querySelector<HTMLElement>('[data-source]')!;
  const kindEl = container.querySelector<HTMLElement>('[data-kind]')!;
  const labelEl = container.querySelector<HTMLElement>('[data-label]')!;
  const sizeRowEl = container.querySelector<HTMLElement>('[data-size-row]')!;
  const sizeEl = container.querySelector<HTMLElement>('[data-size]')!;
  const jsonEl = container.querySelector<HTMLElement>('[data-json]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    const params = props.params ?? {};
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    idEl.textContent = props.viewId;
    dropHintEl.style.display =
      params.source === 'Initial Workspace' ? '' : 'none';
    sourceEl.textContent = String(params.source ?? 'Unknown');
    kindEl.textContent = String(params.kind ?? 'Widget');
    labelEl.textContent = String(params.label ?? props.viewId);
    if (params.sizeKb !== undefined) {
      sizeRowEl.style.display = '';
      sizeEl.textContent = `${String(params.sizeKb)} KB`;
    } else {
      sizeRowEl.style.display = 'none';
    }
    jsonEl.textContent = JSON.stringify(params, null, 2);
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default DroppedWidgetPanel;
