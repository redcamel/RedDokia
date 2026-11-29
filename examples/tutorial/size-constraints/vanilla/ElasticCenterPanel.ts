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
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Elastic Center Stage</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Flexible center pane with <code>minSize: 260</code> (live: <strong data-size></strong>). Automatically absorbs or yields remaining viewport width while the side groups keep their constraints.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Resize the viewport or drag the side dividers — this pane shrinks down to its 260px minimum floor.
      </p>
    </div>
  `;
  const sizeEl = container.querySelector('[data-size]')!;
  const render = (ctx: RedDokiaViewRenderProps) => {
    sizeEl.textContent = `${Math.round(ctx.width)} × ${Math.round(ctx.height)}px`;
  };
  render(initialCtx);
  return { update: render };
}
