import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Right-top EdgeBar tool window ('inspector') registered in `rightTopEdgeBar` with `collapsed: true`.
 * [KO] `rightTopEdgeBar`에 초기 접힘 상태(`collapsed: true`)로 등록되어 우측 아이콘 레일과 연동되는 인스펙터 핸들러입니다.
 */
const InspectorPanel: RedDokiaViewMountHandler = (container) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Inspector</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Registered in <code>rightTopEdgeBar</code> with <code>collapsed: true</code> so it starts folded into the right icon rail until clicked.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Click the Inspector icon again to collapse it back, or right-click the rail icon for Hide, Move to, and Show Tool Window Names.
      </p>
    </div>
  `;
};

export default InspectorPanel;
