/**
 * [EN] Second pane in the right `type: 'row'` horizontal split (`['right-b']`).
 * [KO] 우측 `type: 'row'` 수평 분할의 두 번째 패널(`['right-b']`)입니다.
 */
export default function RightBPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Left-Right B (row)</h3>
      <ul>
        <li>
          Second child in the right <code>{`type: 'row'`}</code> branch
        </li>
        <li>
          Double-click any divider to reset its split ratio to 50:50
        </li>
      </ul>
    </div>
  );
}
