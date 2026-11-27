var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const ResizeLogPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Geometry Monitor</h3>
      <p style="font-size: 13px; opacity: 0.85">
        Drag the divider between groups to inspect real-time
        <code>width</code> / <code>height</code> updates and
        <code>onViewResize</code> callbacks.
      </p>
      <ul data-list></ul>
    </div>
  \`;

  const listEl = container.querySelector<HTMLUListElement>('[data-list]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    const entries = Object.entries(props.geometry.viewRects);
    let html = \`<li>This panel: <strong>\${Math.round(props.width)} × \${Math.round(props.height)}px</strong></li>\`;
    for (let i = 0; i < entries.length; i++) {
      const [viewId, viewRect] = entries[i];
      html += \`<li><code>\${viewId}</code>: \${Math.round(viewRect.width)} × \${Math.round(viewRect.height)}px (\${viewRect.visible ? 'visible' : 'hidden'})</li>\`;
    }
    listEl.innerHTML = html;
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default ResizeLogPanel;
`;export{e as default};