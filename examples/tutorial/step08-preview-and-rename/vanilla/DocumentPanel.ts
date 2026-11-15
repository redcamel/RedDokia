import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler demonstrating preview tab promotion (`promotePreviewView`) and inline rename (`renameView`).
 * [KO] 프리뷰 탭 영구 승격(`promotePreviewView`)과 탭 이름 변경(`renameView`)을 함께 시연하는 순수 DOM 마운트 핸들러입니다.
 */
const DocumentPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <div class="rd-panel-row">
          <span class="rd-panel-badge rd-panel-pill" data-preview-pill></span>
          <span class="rd-panel-badge rd-panel-pill">renamable: true (F2)</span>
        </div>
      </div>

      <div class="rd-panel-body" data-body></div>

      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-promote-btn>
          Promote Preview Tab (promotePreviewView)
        </button>
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-rename-btn>
          Rename to "RenamedFile.ts"
        </button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const previewPillEl = container.querySelector<HTMLElement>('[data-preview-pill]')!;
  const bodyEl = container.querySelector('[data-body]')!;
  const promoteBtn = container.querySelector<HTMLButtonElement>('[data-promote-btn]')!;
  const renameBtn = container.querySelector<HTMLButtonElement>('[data-rename-btn]')!;

  promoteBtn.addEventListener('click', () => {
    currentProps.controller.promotePreviewView(currentProps.viewId);
  });

  renameBtn.addEventListener('click', () => {
    currentProps.controller.renameView(currentProps.viewId, 'RenamedFile.ts');
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isPreview = Boolean(p.viewSpec?.preview);
    titleEl.textContent = p.viewSpec?.title ?? p.viewId;
    previewPillEl.textContent = isPreview
      ? 'preview: true (Italic)'
      : 'Permanent Tab';
    previewPillEl.className = `rd-panel-badge rd-panel-pill ${
      isPreview ? 'rd-panel-badge--teal' : 'rd-panel-badge--accent'
    }`;
    bodyEl.textContent = isPreview
      ? 'Single-clicking files in Explorer reuses one italic preview slot. Double-click the tab or click Promote below to keep it open permanently.'
      : 'This tab is permanent and will stay open while browsing other files in Explorer. Press F2 on the tab header or click Rename below to change its title.';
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
