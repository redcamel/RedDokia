/**
 * [EN] Bottom-right pane mapped via `rightBottom: ['bottom-right']`.
 * [KO] `rightBottom: ['bottom-right']` 슬롯으로 배치된 우하단 패널입니다.
 */
export default function BottomRightPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Bottom-Right Pane</h3>
      <ul>
        <li>
          Mapped via <code>rightBottom: [&apos;bottom-right&apos;]</code>
        </li>
        <li>
          Grab the center <strong>(+)</strong> handle or double-click a divider
          to reset 50:50
        </li>
      </ul>
    </div>
  );
}
