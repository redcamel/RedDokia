import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') comparing push sidebars vs. slide-over drawers.
 * [KO] 일반 분할 사이드바와 슬라이드 오버 드로어의 동작 차이를 비교·제어하는 중앙 에디터 패널 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>Workspace.tsx (${Math.round(width)} × ${Math.round(height)}px)</h3>
      <ul>
        <li><strong>Push Sidebars</strong> (<code>left-top</code>, <code>bottom</code>): resize the center grid when toggled</li>
        <li><strong>Slide-Over Drawer</strong> (<code>edgeDrawerSlots=['right-top']</code>): floats over the workspace without resizing the editor</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-left>Toggle Left Sidebar</button>
        <button type="button" data-bottom>Toggle Bottom Terminal</button>
        <button type="button" data-drawer>Toggle Right AI Drawer</button>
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
