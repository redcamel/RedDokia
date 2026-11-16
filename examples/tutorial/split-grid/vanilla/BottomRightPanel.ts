/**
 * [EN] Bottom-right pane mapped via `right` vertical split (`['bottom-right']`).
 * [KO] `right` 수직 분할(`['bottom-right']`)로 배치된 우하단 패널입니다.
 */
export default function BottomRightPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Bottom-Right</h3>
      <ul>
        <li>Mapped via <code>right.children[1]: ['bottom-right']</code></li>
        <li>Grab the center <strong>(+)</strong> handle or double-click a divider to reset 50:50</li>
      </ul>
    </div>
  `;
}
