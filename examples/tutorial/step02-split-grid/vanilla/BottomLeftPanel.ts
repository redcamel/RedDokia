/**
 * [EN] Bottom-left pane mapped via `leftBottom: ['bottom-left']`.
 * [KO] `leftBottom: ['bottom-left']` 슬롯으로 배치된 좌하단 패널입니다.
 */
export default function BottomLeftPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Bottom-Left Pane</h3>
      <p>
        Mapped via <code>leftBottom: ['bottom-left']</code>. Double-click any
        divider to equalize sizes 50:50.
      </p>
    </div>
  `;
}
