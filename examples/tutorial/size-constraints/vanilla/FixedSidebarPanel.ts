import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] First group configured with `fixed: true`, `size: 220`, `minSize: 170`, `maxSize: 320`. Uses `width` and `height` props to display live solved pixel dimensions.
 * [KO] `fixed: true`, `size: 220`, `minSize: 170`, `maxSize: 320`이 적용된 고정 폭 그룹입니다. `width`와 `height` props로 실시간 계산된 픽셀 크기를 표시합니다.
 */
export default function FixedSidebarPanel(
  container: HTMLElement,
  initialCtx: RedDokiaViewRenderProps
) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Fixed Width Group</h3>
      <ul>
        <li>Current size: <strong data-size></strong></li>
        <li>fixed: true (locks 220px on window resize) · bounds: 170px ~ 320px</li>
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
