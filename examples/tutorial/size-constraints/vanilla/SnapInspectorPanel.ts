import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Third group configured with `snap: true`, `size: 240`, `minSize: 180`, `maxSize: 360`. Uses `width` and `height` props to display live solved pixel dimensions.
 * [KO] `snap: true`, `size: 240`, `minSize: 180`, `maxSize: 360`이 설정된 스냅 접기 그룹입니다. `width`와 `height` props로 실시간 계산된 픽셀 크기를 표시합니다.
 */
export default function SnapInspectorPanel(
  container: HTMLElement,
  initialCtx: RedDokiaViewRenderProps
) {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Snap Collapse Group</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Configured with <code>snap: true</code>, <code>size: 240</code>, <code>minSize: 180</code>, and <code>maxSize: 360</code> (live: <strong data-size></strong>). Snaps completely shut when dragged past half of its minimum width.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Drag the left divider past 180px toward the right edge (under 90px) to snap this group closed.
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
