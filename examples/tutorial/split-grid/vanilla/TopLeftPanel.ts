/**
 * [EN] Top-left pane mapped via `left` vertical split (`['top-left']`).
 * [KO] `left` 수직 분할(`['top-left']`)로 배치된 좌상단 패널입니다.
 */
export default function TopLeftPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Left</h3>
      <ul>
        <li>Mapped via <code>left.children[0]: ['top-left']</code></li>
        <li>Drag the center <strong>(+)</strong> intersection to resize all 4 panes at once</li>
      </ul>
    </div>
  `;
}
