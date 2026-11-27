import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Upper pane in the left vertical split. Reads `groupId` to show which split group currently hosts this tab.
 * [KO] 좌측 수직 분할(col)의 상단 패널입니다. `groupId`를 읽어 현재 이 탭이 속한 분할 그룹 ID를 실시간 표시합니다.
 */
export default function TopLeftPanel(
  container: HTMLElement,
  initialCtx: RedDokiaViewRenderProps
) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Left (col)</h3>
      <ul>
        <li>Host group: <code data-group-id></code></li>
        <li>Stacked vertically in the left col branch</li>
      </ul>
    </div>
  `;
  const groupEl = container.querySelector('[data-group-id]')!;
  const render = (ctx: RedDokiaViewRenderProps) => {
    groupEl.textContent = `groupId: ${ctx.groupId}`;
  };
  render(initialCtx);
  return { update: render };
}
