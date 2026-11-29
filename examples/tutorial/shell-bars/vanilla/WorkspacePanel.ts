import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left workspace sidebar panel ('workspace') docked in `leftTopEdgeBar`.
 * [KO] `leftTopEdgeBar`에 배치된 좌측 워크스페이스 사이드바 핸들러입니다.
 */
const WorkspacePanel: RedDokiaViewMountHandler = (container) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Workspace</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Docked in <code>leftTopEdgeBar</code> inside a workbench shell with custom <code>topBar</code> and <code>statusBar</code> slots.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Click the Workspace icon on the left rail to toggle collapse, or use the <code>View</code> menu in <code>topBar.menus</code>.
      </p>
    </div>
  `;
};

export default WorkspacePanel;
