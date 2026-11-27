import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Right pane in the right horizontal split. Reads `groupId` to show which split group currently hosts this tab.
 * [KO] 우측 수평 분할(row)의 우측 패널입니다. `groupId`를 읽어 현재 이 탭이 속한 분할 그룹 ID를 실시간 표시합니다.
 */
export default function RightBPanel(
  container: HTMLElement,
  initialCtx: RedDokiaViewRenderProps
) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Left-Right B (row)</h3>
      <ul>
        <li>Host group: <code data-group-id></code></li>
        <li>Double-click any divider to equalize split ratios to 50:50</li>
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
