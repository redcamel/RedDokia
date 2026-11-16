/**
 * [EN] Right pane mapped via `right` horizontal split (`type: 'row'`, `['bottom-right']`).
 * [KO] `right` 수평 분할(`type: 'row'`, `['bottom-right']`)로 배치된 우측 패널입니다.
 */
export default function BottomRightPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Bottom-Right</h3>
      <ul>
        <li>
          Mapped via <code>right.children[1]: [&apos;bottom-right&apos;]</code>
        </li>
        <li>
          Grab the center <strong>(+)</strong> handle or double-click a divider
          to reset 50:50
        </li>
      </ul>
    </div>
  );
}
