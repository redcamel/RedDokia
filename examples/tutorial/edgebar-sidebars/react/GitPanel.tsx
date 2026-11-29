/**
 * [EN] Left-bottom EdgeBar tool window ('git') with `badge: 3` registered in `leftBottomEdgeBar`.
 * [KO] `leftBottomEdgeBar`(`badge: 3`)에 등록된 소스 컨트롤 툴 윈도우입니다.
 */
export default function GitPanel() {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Source Control</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Registered in <code>leftBottomEdgeBar</code> with <code>badge: 3</code>{' '}
        on the bottom-left icon rail.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Click the active icon on the left rail to collapse this tool window, or
        right-click to move it to another edge.
      </p>
    </div>
  );
}
