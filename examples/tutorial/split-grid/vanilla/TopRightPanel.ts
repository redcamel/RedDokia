/**
 * [EN] Right pane mapped via `contents.children[1]` horizontal split (`type: 'row'`, `['top-right']`).
 * [KO] `contents.children[1]` 수평 분할(`type: 'row'`, `['top-right']`)로 배치된 우측 패널입니다.
 */
export default function TopRightPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Right</h3>
      <ul>
        <li>Mapped via <code>contents.children[1].children[0]: ['top-right']</code></li>
        <li>Drag any horizontal or vertical divider to adjust split ratios</li>
      </ul>
    </div>
  `;
}
