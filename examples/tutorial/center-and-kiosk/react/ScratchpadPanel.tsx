/**
 * [EN] Normal group in `contents` (`{ children: ['scratchpad'], size: 220 }`) that is removed from the grid when its last tab is closed.
 * [KO] 마지막 탭을 닫으면 그리드에서 자동으로 제거되는 일반 그룹(`{ children: ['scratchpad'], size: 220 }`)입니다.
 */
export default function ScratchpadPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Scratchpad</h3>
      <ul>
        <li>
          Standard group without <code>contentsStage: true</code>
        </li>
        <li>
          Click the tab close (<code>×</code>) button to remove this group so
          the adjacent panels expand
        </li>
      </ul>
    </div>
  );
}
