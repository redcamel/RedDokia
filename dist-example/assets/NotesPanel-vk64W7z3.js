var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const NotesPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Visibility Pause Test</h3>
      <ul>
        <li>While this tab is active, <code>Live Canvas</code> receives <code>isActive: false</code> and pauses its <code>requestAnimationFrame</code> loop automatically.</li>
        <li>Switch back to <strong>Live Canvas</strong> to confirm the wave resumes from the exact paused frame without remounting.</li>
        <li>Current panel size: <strong data-size></strong></li>
      </ul>
    </div>
  \`;

  const sizeEl = container.querySelector<HTMLElement>('[data-size]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    sizeEl.textContent = \`\${Math.round(props.width)} × \${Math.round(props.height)}px\`;
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default NotesPanel;
`;export{e as default};