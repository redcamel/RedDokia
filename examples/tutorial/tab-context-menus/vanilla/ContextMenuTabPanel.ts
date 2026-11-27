import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM panel showing which context menu pattern this tab uses and the last right-click action executed.
 * [KO] 이 탭에 적용된 컨텍스트 메뉴 패턴(전역/개별, append/replace)과 최근 우클릭 실행 결과를 표시하는 순수 DOM 패널입니다.
 */
const ContextMenuTabPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title></h3>
      <p>
        Right-click each tab header above to compare
        <strong>global</strong> vs <strong>per-view</strong> context menus.
      </p>
      <ul>
        <li><strong>Tab ID:</strong> <code data-view-id></code></li>
        <li><strong>Menu Pattern:</strong> <code data-pattern></code></li>
        <li><strong>Last Context Menu Action:</strong> <code data-last-action></code></li>
      </ul>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const viewIdEl = container.querySelector('[data-view-id]')!;
  const patternEl = container.querySelector('[data-pattern]')!;
  const lastActionEl = container.querySelector('[data-last-action]')!;

  const syncDOM = (props: RedDokiaViewRenderProps) => {
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    viewIdEl.textContent = props.viewId;
    patternEl.textContent =
      (props.viewSpec?.params?.menuPattern as string) ||
      'Global getTabContextMenuItems';
    lastActionEl.textContent =
      (props.viewSpec?.params?.lastAction as string) ||
      'Right-click a tab header above to run a custom action';
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default ContextMenuTabPanel;
