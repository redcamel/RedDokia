import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM panel mount handler demonstrating preview tab promotion (`promotePreviewView`) and runtime title update (`updateView`).
 * [KO] 프리뷰 탭 영구 승격(`promotePreviewView`)과 런타임 탭 제목 변경(`updateView`)을 함께 시연하는 순수 DOM 마운트 핸들러입니다.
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
          Promote Preview Tab (promotePreviewView)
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
    currentProps.controller.promotePreviewView(currentProps.viewId);
  });

  renameBtn.addEventListener('click', () => {
    currentProps.controller.updateView(currentProps.viewId, {
      title: 'RenamedFile.ts',
    });
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isPreview = Boolean(p.viewSpec?.preview);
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
