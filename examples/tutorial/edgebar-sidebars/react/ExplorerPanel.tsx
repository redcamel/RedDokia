/**
 * [EN] Left-top EdgeBar tool window ('explorer') registered in `leftTopEdgeBar`.
 * [KO] `leftTopEdgeBar`에 등록되어 좌측 상단 아이콘 레일과 연동되는 탐색기 툴 윈도우입니다.
 */
export default function ExplorerPanel() {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Explorer</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Registered in <code>leftTopEdgeBar</code> alongside Search on the
        top-left icon rail.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Click the active rail icon or the header minimize button to collapse, or
        right-click any rail icon for Hide, Move to, and Show Tool Window Names.
      </p>
    </div>
  );
}
