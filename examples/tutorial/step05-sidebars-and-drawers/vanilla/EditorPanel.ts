import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the center editor ('editor') comparing push sidebars vs. slide-over drawers.
 * [KO] 일반 분할 사이드바와 슬라이드 오버 드로어의 동작 차이를 비교·제어하는 중앙 에디터 패널('editor') 순수 DOM 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--accent">SIDEBARS VS. SLIDE-OVER DRAWERS</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced" data-title>
          Workspace.tsx (${Math.round(width)} × ${Math.round(height)}px)
        </h4>
        <p class="rd-panel-body">
          Standard sidebars (<code class="rd-panel-inline-code">left-top</code>,
          <code class="rd-panel-inline-code">bottom</code>) push and resize the center grid, while slots in
          <code class="rd-panel-inline-code">edgeDrawerSlots=['right-top']</code> slide over as an overlay without resizing the editor.
        </p>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-left>Toggle Left Sidebar</button>
        <button type="button" class="rd-panel-btn" data-bottom>Toggle Bottom Terminal</button>
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-drawer>Toggle Right AI Drawer</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container.querySelector('[data-left]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('left-top');
  });
  container.querySelector('[data-bottom]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('bottom');
  });
  container.querySelector('[data-drawer]')!.addEventListener('click', () => {
    controller.toggleEdgeSlotDrawer('right-top');
  });

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `Workspace.tsx (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default EditorPanel;
