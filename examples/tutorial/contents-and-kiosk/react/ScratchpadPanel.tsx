/**
 * [EN] Single-tab group in `contents` (`{ children: ['scratchpad'], size: 220 }`) that collapses away when other document tabs remain open.
 * [KO] 다른 문서 탭이 열려 있을 때 탭을 닫으면 그리드에서 제거되는 단일 탭 그룹(`{ children: ['scratchpad'], size: 220 }`)입니다.
 */
export default function ScratchpadPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Scratchpad</h3>
      <ul>
        <li>
          Configured via <code>{`{ children: ['scratchpad'], size: 220 }`}</code>
        </li>
        <li>
          Click the tab close (<code>×</code>) button — if other unlocked tabs
          remain open, this group is removed so adjacent groups expand
        </li>
      </ul>
    </div>
  );
}
