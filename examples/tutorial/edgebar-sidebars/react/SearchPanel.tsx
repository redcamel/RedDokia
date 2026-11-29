/**
 * [EN] Left-top EdgeBar tool window ('search') registered in `leftTopEdgeBar`.
 * [KO] `leftTopEdgeBar`의 두 번째 아이콘으로 등록된 검색 툴 윈도우입니다.
 */
export default function SearchPanel() {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Search</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Registered as the second tool window in <code>leftTopEdgeBar</code> on
        the top-left icon rail.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Switch between Explorer and Search from the top-left rail, or
        right-click a rail icon to move or hide it.
      </p>
    </div>
  );
}
