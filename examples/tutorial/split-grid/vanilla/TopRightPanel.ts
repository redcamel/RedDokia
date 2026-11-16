/**
 * [EN] Top-right pane mapped via `right: ['top-right']`.
 * [KO] `right: ['top-right']` 슬롯으로 배치된 우상단 패널입니다.
 */
export default function TopRightPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Right Pane</h3>
      <ul>
        <li>Mapped via <code>right: ['top-right']</code></li>
        <li>Drag any horizontal or vertical divider to adjust split ratios</li>
      </ul>
    </div>
  `;
}
