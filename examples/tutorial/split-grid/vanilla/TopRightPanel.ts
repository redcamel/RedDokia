/**
 * [EN] Top-right pane mapped via `right` vertical split (`['top-right']`).
 * [KO] `right` 수직 분할(`['top-right']`)로 배치된 우상단 패널입니다.
 */
export default function TopRightPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Right</h3>
      <ul>
        <li>Mapped via <code>right.children[0]: ['top-right']</code></li>
        <li>Drag any horizontal or vertical divider to adjust split ratios</li>
      </ul>
    </div>
  `;
}
