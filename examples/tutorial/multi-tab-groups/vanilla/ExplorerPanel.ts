import type { RedDokiaViewMountHandler } from 'reddokia';

const ExplorerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Explorer</h3>
      <ul>
        <li data-size>Slot: <code>left</code> (${Math.round(width)} × ${Math.round(height)}px)</li>
        <li><code>closable: false</code> hides the tab close (<code>×</code>) button</li>
        <li><code>icon: RedDokiaIcons.FolderTree</code> renders a built-in tab icon</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-a>Focus Editor A</button>
        <button type="button" data-b>Focus Editor B</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container
    .querySelector('[data-a]')!
    .addEventListener('click', () => controller.openView('editor-a'));
  container
    .querySelector('[data-b]')!
    .addEventListener('click', () => controller.openView('editor-b'));

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.innerHTML = `Slot: <code>left</code> (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default ExplorerPanel;
