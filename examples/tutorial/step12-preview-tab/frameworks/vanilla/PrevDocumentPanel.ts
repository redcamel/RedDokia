import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for preview/permanent document tabs.
 * [KO] 프리뷰 및 영구 문서 탭을 위한 순수 DOM 마운트 핸들러입니다.
 */
const PrevDocumentPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <span
          data-pill
          style="display: inline-flex; align-items: center; min-height: 26px; box-sizing: border-box; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: var(--rd-font-mono); background: var(--rd-group-header-bg); border: 1px solid var(--rd-border)"
        ></span>
      </div>
      <div class="rd-panel-body" data-body></div>
      <pre
        data-snippet
        style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); font-size: 13px; line-height: 1.65; font-variant-numeric: tabular-nums; margin: 0; overflow: auto"
      ></pre>
      <button
        type="button"
        data-promote
        style="min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--rd-accent); border: 1px solid var(--rd-accent); color: var(--rd-text-on-accent, #ffffff); align-self: flex-start"
      >
        Promote to Permanent Tab
      </button>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const pillEl = container.querySelector<HTMLElement>('[data-pill]')!;
  const bodyEl = container.querySelector('[data-body]')!;
  const snippetEl = container.querySelector('[data-snippet]')!;
  const promoteBtn = container.querySelector<HTMLButtonElement>('[data-promote]')!;

  // [EN] Promote this preview tab to a permanent tab programmatically
  // [KO] 현재 프리뷰 탭을 영구 탭으로 프로그래밍 방식 승격
  promoteBtn.addEventListener('click', () => {
    currentProps.controller.promotePreviewView(currentProps.viewId);
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isPreview = Boolean(p.viewSpec?.preview);
    titleEl.textContent = p.viewSpec?.title ?? p.viewId;
    pillEl.textContent = isPreview ? 'PREVIEW (ITALIC)' : 'PERMANENT TAB';
    pillEl.style.color = isPreview
      ? 'var(--rd-accent-teal)'
      : 'var(--rd-accent)';
    bodyEl.textContent = isPreview
      ? 'Single-clicking in the explorer reuses a single italic preview slot without cluttering your tab bar.'
      : 'This document has been promoted to a permanent tab and will stay open when previewing other files.';
    snippetEl.textContent = (p.viewSpec?.params?.snippet as string) ?? '';
    promoteBtn.style.display = isPreview ? '' : 'none';
  };

  syncDOM(initialProps);

  return {
    update: nextProps => {
      syncDOM(nextProps);
    },
  };
};

export default PrevDocumentPanel;
