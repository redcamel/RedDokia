/**
 * [EN] Bottom-left pane mapped via `left` vertical split (`['bottom-left']`).
 * [KO] `left` 수직 분할(`['bottom-left']`)로 배치된 좌하단 패널입니다.
 */
export default function BottomLeftPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Bottom-Left</h3>
      <ul>
        <li>Mapped via <code>left.children[1]: ['bottom-left']</code></li>
        <li>Double-click any divider to equalize sizes 50:50</li>
      </ul>
    </div>
  `;
}
