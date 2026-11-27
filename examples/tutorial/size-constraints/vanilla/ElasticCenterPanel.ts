import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Center group configured with `minSize: 260` that absorbs remaining viewport width. Uses `width` and `height` props to display live solved pixel dimensions.
 * [KO] 남은 뷰포트 폭을 유동적으로 흡수하는 중앙 그룹(`minSize: 260`)입니다. `width`와 `height` props로 실시간 계산된 픽셀 크기를 표시합니다.
 */
export default function ElasticCenterPanel(
  container: HTMLElement,
  initialCtx: RedDokiaViewRenderProps
) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Elastic Center Stage</h3>
      <ul>
        <li>Current size: <strong data-size></strong></li>
        <li>Flexible center pane (minSize: 260px) — absorbs remaining width as viewport resizes</li>
      </ul>
    </div>
  `;
  const sizeEl = container.querySelector('[data-size]')!;
  const render = (ctx: RedDokiaViewRenderProps) => {
    sizeEl.textContent = `${Math.round(ctx.width)} × ${Math.round(ctx.height)}px`;
  };
  render(initialCtx);
  return { update: render };
}
