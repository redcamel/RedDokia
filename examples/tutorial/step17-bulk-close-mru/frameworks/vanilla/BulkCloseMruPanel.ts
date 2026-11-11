import type { RedDokiaViewMountHandler, RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const STATUS_PILL_CSS =
  'display:inline-flex;align-items:center;min-height:26px;box-sizing:border-box;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;font-family:var(--rd-font-mono);background:var(--rd-group-header-bg);border:1px solid var(--rd-border);color:var(--rd-accent-teal);';

const RESTORE_BTN_CSS =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-group-header-bg);font-family:var(--rd-font-mono);border:1px solid var(--rd-accent);color:var(--rd-accent);';

function formatStatusLabel(props: RedDokiaViewRenderProps): string {
  if (props.viewSpec?.pinned) return 'PINNED';
  if (props.viewSpec?.dirty) return 'DIRTY (UNSAVED)';
  return 'SAVED';
}

/**
 * [EN] Pure DOM panel mount handler for Bulk Close & MRU tabs.
 * [KO] 일괄 탭 닫기 및 MRU 탭 테스트를 위한 순수 DOM 마운트 핸들러입니다.
 */
const BulkCloseMruPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <span style="${STATUS_PILL_CSS}" data-status></span>
      </div>
      <div class="rd-panel-body">
        Switch between tabs to build MRU (Most-Recently-Used) history, then close the active tab or run bulk close actions below. Pinned tabs stay protected, and Close Saved preserves dirty tabs.
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-action="other">closeOtherViews</button>
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-action="right">closeViewsToRight</button>
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-action="saved">closeSavedViews</button>
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-action="all">closeAllViews</button>
        <button type="button" style="${RESTORE_BTN_CSS}" data-action="restore">Restore All Tabs</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const statusEl = container.querySelector<HTMLElement>('[data-status]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    statusEl.textContent = formatStatusLabel(props);
  };

  syncDom(initialProps);

  // [EN] Wire bulk close buttons to controller commands
  // [KO] 일괄 탭 닫기 버튼을 컨트롤러 명령에 연결
  container
    .querySelector('[data-action="other"]')!
    .addEventListener('click', () => {
      currentProps.controller.closeOtherViews(
        currentProps.groupId ?? 'mru-group',
        currentProps.viewId
      );
    });
  container
    .querySelector('[data-action="right"]')!
    .addEventListener('click', () => {
      currentProps.controller.closeViewsToRight(
        currentProps.groupId ?? 'mru-group',
        currentProps.viewId
      );
    });
  container
    .querySelector('[data-action="saved"]')!
    .addEventListener('click', () => {
      currentProps.controller.closeSavedViews(
        currentProps.groupId ?? 'mru-group'
      );
    });
  container
    .querySelector('[data-action="all"]')!
    .addEventListener('click', () => {
      currentProps.controller.closeAllViews(
        currentProps.groupId ?? 'mru-group'
      );
    });
  container
    .querySelector('[data-action="restore"]')!
    .addEventListener('click', () => {
      currentProps.controller.resetLayout();
    });

  return {
    update: syncDom,
  };
};

export default BulkCloseMruPanel;
