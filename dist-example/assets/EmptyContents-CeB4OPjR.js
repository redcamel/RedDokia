var e=`import type { RedDokiaSlotMountHandler } from 'reddokia';

const EmptyContents: RedDokiaSlotMountHandler = (container, controller) => {
  container.innerHTML = \`
    <div style="padding: 24px; text-align: center">
      <h3>Contents Stage Stays Open</h3>
      <p>When all tabs in <code>contents</code> are closed, the workspace stays open and renders <code>renderEmptyContents</code>.</p>
      <div style="display: flex; gap: 8px; justify-content: center">
        <button type="button" data-reopen-a>Reopen Document A</button>
        <button type="button" data-reopen-b>Reopen README.md</button>
      </div>
    </div>
  \`;

  container.querySelector('[data-reopen-a]')!.addEventListener('click', () => {
    controller.openView('main-doc');
  });
  container.querySelector('[data-reopen-b]')!.addEventListener('click', () => {
    controller.openView('readme-doc');
  });
};

export default EmptyContents;
`;export{e as default};