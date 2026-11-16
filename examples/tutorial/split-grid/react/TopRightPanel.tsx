/**
 * [EN] Top-right pane mapped via `right` vertical split (`['top-right']`).
 * [KO] `right` 수직 분할(`['top-right']`)로 배치된 우상단 패널입니다.
 */
export default function TopRightPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Top-Right</h3>
      <ul>
        <li>
          Mapped via <code>right.children[0]: [&apos;top-right&apos;]</code>
        </li>
        <li>Drag any horizontal or vertical divider to adjust split ratios</li>
      </ul>
    </div>
  );
}
