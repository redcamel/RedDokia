import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Collapsible sidebar toggled by the external toolbar, displaying the live count of dynamic runtime views.
 * [KO] 외부 툴바로 접고 펼치는 사이드바 패널로, 현재 열린 동적 런타임 뷰 개수를 표시합니다.
 */
const SpawnerPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Sidebar</h3>
      <p>Use the external toolbar above to spawn parameterized tabs, toggle this sidebar, or reset the layout.</p>
      <p>Runtime views: <strong data-count>0</strong></p>
    </div>
  `;

  const countEl = container.querySelector<HTMLElement>('[data-count]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    countEl.textContent = String(Object.keys(props.layoutState.runtimeViews ?? {}).length);
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default SpawnerPanel;
