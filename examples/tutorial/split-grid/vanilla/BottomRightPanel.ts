/**
 * [EN] Right pane mapped via `contents.children[1]` horizontal split (`type: 'row'`, `['bottom-right']`).
 * [KO] `contents.children[1]` 수평 분할(`type: 'row'`, `['bottom-right']`)로 배치된 우측 패널입니다.
 */
export default function BottomRightPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Bottom-Right</h3>
      <ul>
        <li>Mapped via <code>contents.children[1].children[1]: ['bottom-right']</code></li>
        <li>Grab the center <strong>(+)</strong> handle or double-click a divider to reset 50:50</li>
      </ul>
    </div>
  `;
}
