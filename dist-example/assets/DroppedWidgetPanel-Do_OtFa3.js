var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const DroppedWidgetPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3><span data-title></span> (<code data-id></code>)</h3>
      <ul>
        <li>Source: <strong data-source></strong></li>
        <li>Kind: <strong data-kind></strong></li>
        <li>Label: <strong data-label></strong></li>
        <li data-size-row style="display: none">Size: <strong data-size></strong></li>
      </ul>
      <pre data-json></pre>
    </div>
  \`;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const idEl = container.querySelector<HTMLElement>('[data-id]')!;
  const sourceEl = container.querySelector<HTMLElement>('[data-source]')!;
  const kindEl = container.querySelector<HTMLElement>('[data-kind]')!;
  const labelEl = container.querySelector<HTMLElement>('[data-label]')!;
  const sizeRowEl = container.querySelector<HTMLElement>('[data-size-row]')!;
  const sizeEl = container.querySelector<HTMLElement>('[data-size]')!;
  const jsonEl = container.querySelector<HTMLElement>('[data-json]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    const params = props.params ?? {};
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    idEl.textContent = props.viewId;
    sourceEl.textContent = String(params.source ?? 'Unknown');
    kindEl.textContent = String(params.kind ?? 'Widget');
    labelEl.textContent = String(params.label ?? props.viewId);
    if (params.sizeKb !== undefined) {
      sizeRowEl.style.display = '';
      sizeEl.textContent = \`\${String(params.sizeKb)} KB\`;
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
`;export{e as default};