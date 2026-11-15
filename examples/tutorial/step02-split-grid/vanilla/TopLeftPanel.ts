/**
 * [EN] Top-left pane mapped via `left: ['top-left']`.
 * [KO] `left: ['top-left']` 슬롯으로 배치된 좌상단 패널입니다.
 */
export default function TopLeftPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Left Pane</h3>
      <ul>
        <li>Mapped via <code>left: ['top-left']</code></li>
        <li>Drag the center <strong>(+)</strong> intersection to resize all 4 panes at once</li>
      </ul>
    </div>
  `;
}
