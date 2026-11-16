/**
 * [EN] Bottom-left pane mapped via `left` vertical split (`['bottom-left']`).
 * [KO] `left` 수직 분할(`['bottom-left']`)로 배치된 좌하단 패널입니다.
 */
export default function BottomLeftPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Bottom-Left</h3>
      <ul>
        <li>
          Mapped via <code>left.children[1]: [&apos;bottom-left&apos;]</code>
        </li>
        <li>Double-click any divider to equalize sizes 50:50</li>
      </ul>
    </div>
  );
}
