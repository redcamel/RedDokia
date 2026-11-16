import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM responsive sidebar panel displaying its live dimensions and auto-collapse breakpoint threshold.
 * [KO] 현재 픽셀 크기와 반응형 자동 접힘 임계 폭을 표시하는 순수 DOM 사이드바 패널입니다.
 */
const ResponsiveSidebarPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title></h3>
      <ul>
        <li>Size: <strong data-size></strong></li>
        <li data-desc></li>
      </ul>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const sizeEl = container.querySelector<HTMLElement>('[data-size]')!;
  const descEl = container.querySelector<HTMLElement>('[data-desc]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    sizeEl.textContent = `${Math.round(props.width)} × ${Math.round(props.height)} px`;
    descEl.innerHTML =
      props.viewId === 'left-sidebar'
        ? 'Auto-collapses when viewport width drops below <code>680px</code>'
        : 'Auto-collapses first when viewport width drops below <code>920px</code>';
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default ResponsiveSidebarPanel;
