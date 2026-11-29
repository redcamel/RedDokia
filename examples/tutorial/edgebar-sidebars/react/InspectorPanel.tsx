/**
 * [EN] Right-top EdgeBar tool window ('inspector') registered in `rightTopEdgeBar` with `collapsed: true`.
 * [KO] `rightTopEdgeBar`에 초기 접힘 상태(`collapsed: true`)로 등록되어 우측 아이콘 레일과 연동되는 인스펙터 툴 윈도우입니다.
 */
export default function InspectorPanel() {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Inspector</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Registered in <code>rightTopEdgeBar</code> with{' '}
        <code>collapsed: true</code> so it starts folded into the right icon
        rail until clicked.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Click the Inspector icon again to collapse it back, or right-click the
        rail icon for Hide, Move to, and Show Tool Window Names.
      </p>
    </div>
  );
}
