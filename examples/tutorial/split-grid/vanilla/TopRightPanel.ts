/**
 * [EN] Right pane mapped via `right` horizontal split (`type: 'row'`, `['top-right']`).
 * [KO] `right` 수평 분할(`type: 'row'`, `['top-right']`)로 배치된 우측 패널입니다.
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
