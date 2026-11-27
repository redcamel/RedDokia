var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const SnapInspectorPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Snap Collapse Group</h3>
      <ul>
        <li>Current width: <strong data-w></strong> (bounds: <code>180px ~ 360px</code>)</li>
        <li><code>snap: true</code> — Drag the left divider past <strong>180px</strong> toward the right edge (under 90px) to snap-collapse this group shut.</li>
      </ul>
    </div>
  \`;

  const widthEl = container.querySelector<HTMLElement>('[data-w]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    widthEl.textContent = \`\${Math.round(props.width)}px\`;
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default SnapInspectorPanel;
`;export{e as default};