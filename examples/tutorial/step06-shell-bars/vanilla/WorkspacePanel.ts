import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left workspace sidebar panel ('workspace') synchronized with the TopBar View menu and EdgeBar rail.
 * [KO] 좌측 워크스페이스 사이드바('workspace')의 순수 DOM 마운트 핸들러입니다.
 */
const WorkspacePanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Workspace</h3>
      <ul>
        <li data-size>Size: ${Math.round(width)} × ${Math.round(height)}px</li>
        <li>Synced with TopBar View menu, EdgeBar rail, and StatusBar</li>
      </ul>
      <button type="button" data-hide>Hide Sidebar</button>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container.querySelector('[data-hide]')!.addEventListener('click', () => {
    controller.toggleLeftColumn();
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `Size: ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default WorkspacePanel;
