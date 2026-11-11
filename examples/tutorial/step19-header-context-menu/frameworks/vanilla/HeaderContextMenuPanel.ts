import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

const GROUP_PILL_CSS =
  'display:inline-flex;align-items:center;min-height:26px;box-sizing:border-box;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;font-family:var(--rd-font-mono);background:var(--rd-group-header-bg);border:1px solid var(--rd-border);color:var(--rd-accent-teal);';

const GUIDE_CARD_CSS =
  'padding:14px 16px;border-radius:10px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);margin:0;font-size:14px;line-height:1.6;color:var(--rd-text-muted);font-variant-numeric:tabular-nums;display:flex;flex-direction:column;gap:6px;';

/**
 * [EN] Pure DOM panel mount handler for the Header Actions & Context Menu panel.
 * [KO] 그룹 헤더 액션 및 탭 컨텍스트 메뉴 안내 패널을 위한 순수 DOM 마운트 핸들러입니다.
 */
const HeaderContextMenuPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <span style="${GROUP_PILL_CSS}" data-group></span>
      </div>

      <div style="${GUIDE_CARD_CSS}">
        <div>
          1. Click <strong style="color:var(--rd-text-main)">+ New Tab</strong> in any group header (<code class="rd-panel-inline-code">renderGroupHeaderActions</code>).
        </div>
        <div>
          2. Right-click any tab to run <strong style="color:var(--rd-text-main)">[VERIFIED] Tag</strong> or <strong style="color:var(--rd-text-main)">Duplicate Right</strong> (<code class="rd-panel-inline-code">getTabContextMenuItems</code>).
        </div>
        <div>
          3. Click the Split icon on a single-tab group like <code class="rd-panel-inline-code">hcm-right</code> to trigger <code class="rd-panel-inline-code">onDuplicateView</code>.
        </div>
      </div>

      <div>
        <button type="button" class="rd-panel-btn rd-panel-btn--mono" data-split>
          Split Current Group Right
        </button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const groupEl = container.querySelector<HTMLElement>('[data-group]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    groupEl.textContent = props.groupId ?? 'floating';
  };

  syncDom(initialProps);

  // [EN] Split the current group horizontally
  // [KO] 현재 그룹을 수평 분할
  container.querySelector('[data-split]')!.addEventListener('click', () => {
    if (currentProps.groupId) {
      currentProps.controller.splitGroup(currentProps.groupId, 'horizontal');
    }
  });

  return {
    update: syncDom,
  };
};

export default HeaderContextMenuPanel;
