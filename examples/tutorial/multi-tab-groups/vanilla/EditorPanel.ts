import type { RedDokiaViewMountHandler } from 'reddokia';

const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { viewId, viewSpec, width, height, controller }
) => {
  const siblingId = viewId === 'editor-a' ? 'editor-b' : 'editor-a';
  const siblingTitle = siblingId === 'editor-a' ? 'Editor A' : 'Editor B';

  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>${viewSpec?.title ?? viewId}</h3>
      <ul>
        <li data-size>Stacked in <code>center: ['editor-a', 'editor-b']</code> (${Math.round(width)} × ${Math.round(height)}px)</li>
        <li>Drag any tab header onto another tab bar to merge or reorder tabs</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-switch>Switch to ${siblingTitle}</button>
        <button type="button" data-reset>Reset Layout</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const sizeEl = container.querySelector('[data-size]')!;
  container
    .querySelector('[data-switch]')!
    .addEventListener('click', () => controller.activateView(siblingId));
  container
    .querySelector('[data-reset]')!
    .addEventListener('click', () => controller.resetLayout());

  return {
    update: ({ viewSpec: vs, viewId: vid, width: w, height: h }) => {
      titleEl.textContent = vs?.title ?? vid;
      sizeEl.innerHTML = `Stacked in <code>center: ['editor-a', 'editor-b']</code> (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default EditorPanel;
