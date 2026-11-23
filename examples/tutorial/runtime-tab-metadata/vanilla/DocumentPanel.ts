import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 */
const DocumentPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title></h3>
      <ul>
        <li data-preview-item></li>
        <li><code>updateView(id, { title })</code> — Updates the tab title programmatically at runtime</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-promote-btn>
        </button>
        <button type="button" data-rename-btn>
          Rename to "RenamedFile.ts"
        </button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const previewItemEl = container.querySelector('[data-preview-item]')!;
  const promoteBtn = container.querySelector<HTMLButtonElement>('[data-promote-btn]')!;
  const renameBtn = container.querySelector<HTMLButtonElement>('[data-rename-btn]')!;

  promoteBtn.addEventListener('click', () => {
  });

  renameBtn.addEventListener('click', () => {
    currentProps.controller.updateView(currentProps.viewId, {
      title: 'RenamedFile.ts',
    });
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isPreview = false;
    titleEl.textContent = p.viewSpec?.title ?? p.viewId;
    previewItemEl.innerHTML = `<code>preview: ${String(isPreview)}</code> — ${
      isPreview
        ? 'Transient italic preview slot (reused on 1-click in Explorer; double-click tab to keep open)'
        : 'Permanent tab (kept open when browsing other files)'
    }`;
    promoteBtn.style.display = isPreview ? '' : 'none';
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default DocumentPanel;
