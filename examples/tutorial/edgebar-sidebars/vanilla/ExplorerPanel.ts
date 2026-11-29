import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left-top EdgeBar tool window ('explorer') registered in `leftTopEdgeBar`.
 * [KO] `leftTopEdgeBar`에 등록되어 좌측 상단 아이콘 레일과 연동되는 탐색기 핸들러입니다.
 */
const ExplorerPanel: RedDokiaViewMountHandler = (container) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Explorer</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Registered in <code>leftTopEdgeBar</code> alongside Search on the top-left icon rail.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Click the active rail icon or the header minimize button to collapse, or right-click any rail icon for Hide, Move to, and Show Tool Window Names.
      </p>
    </div>
  `;
};

export default ExplorerPanel;
