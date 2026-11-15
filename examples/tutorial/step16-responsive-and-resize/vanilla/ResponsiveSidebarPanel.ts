import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM responsive sidebar panel displaying its live dimensions and auto-collapse breakpoint threshold.
 * [KO] 현재 픽셀 크기와 반응형 자동 접힘 임계 폭을 표시하는 순수 DOM 사이드바 패널입니다.
 */
const ResponsiveSidebarPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading" data-title></strong>
      <div class="rd-panel-mono-card" data-size></div>
      <div class="rd-panel-body" data-desc></div>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const sizeEl = container.querySelector<HTMLElement>('[data-size]')!;
  const descEl = container.querySelector<HTMLElement>('[data-desc]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    sizeEl.textContent = `${Math.round(props.width)} × ${Math.round(props.height)} px`;
    descEl.textContent =
      props.viewId === 'left-sidebar'
        ? 'Auto-collapses when viewport width drops below 680px.'
        : 'Auto-collapses first when viewport width drops below 920px.';
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default ResponsiveSidebarPanel;
