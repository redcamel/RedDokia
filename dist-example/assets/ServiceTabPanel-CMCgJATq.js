var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM panel displaying live tab metadata updated exclusively via right-click custom context menu actions.
 * [KO] 탭 우클릭 커스텀 컨텍스트 메뉴 액션으로 변경된 탭 메타데이터와 최근 실행 결과를 표시하는 순수 DOM 패널입니다.
 */
const ServiceTabPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3 data-title></h3>
      <p>
        Right-click any tab header above to open the extended context menu built
        with <code>getTabContextMenuItems</code>.
      </p>
      <ul>
        <li><strong>Tab ID:</strong> <code data-view-id></code></li>
        <li><strong>Verified Tag:</strong> <code data-verified></code></li>
        <li><strong>Last Context Menu Action:</strong> <code data-last-action></code></li>
      </ul>
      <p style="margin-top: 12px; opacity: 0.8">
        Custom items at the bottom of the right-click menu:
        <strong>Toggle [VERIFIED] Tag</strong> ·
        <strong>Highlight Tab Icon</strong> ·
        <strong>Reset Tab Metadata</strong> (disabled when unmodified).
      </p>
    </div>
  \`;

  const titleEl = container.querySelector('[data-title]')!;
  const viewIdEl = container.querySelector('[data-view-id]')!;
  const verifiedEl = container.querySelector('[data-verified]')!;
  const lastActionEl = container.querySelector('[data-last-action]')!;

  const syncDOM = (props: RedDokiaViewRenderProps) => {
    const title = props.viewSpec?.title ?? props.viewId;
    const isVerified = title.startsWith('[VERIFIED] ');
    const lastAction =
      (props.viewSpec?.params?.lastAction as string) ||
      'Right-click a tab header above to run a custom action';

    titleEl.textContent = title;
    viewIdEl.textContent = props.viewId;
    verifiedEl.textContent = isVerified ? 'ON' : 'OFF';
    lastActionEl.textContent = lastAction;
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default ServiceTabPanel;
`;export{e as default};