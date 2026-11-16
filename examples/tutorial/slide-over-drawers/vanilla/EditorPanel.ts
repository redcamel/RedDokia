import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') comparing a docked push sidebar (`left-top`) against a slide-over drawer (`right-top`).
 * [KO] 고정 도킹 사이드바(`left-top`)와 슬라이드 오버 드로어(`right-top`)의 동작 차이를 비교·제어하는 중앙 에디터 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>Editor (${Math.round(width)} × ${Math.round(height)}px)</h3>
      <ul>
        <li><strong>Slide-Over Drawer</strong> (<code>drawer: true</code>): floats over the workspace without changing the editor width above</li>
        <li><strong>toggleEdgeSlotDrawer()</strong>: switches a slot between Pinned Grid Dock and Slide-Over Drawer mode at runtime</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-drawer>Open / Close Right Copilot Drawer</button>
        <button type="button" data-mode>Switch Right Mode (Drawer ↔ Docked)</button>
        <button type="button" data-left>Toggle Left Docked Sidebar</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container.querySelector('[data-drawer]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('right-top');
  });
  container.querySelector('[data-mode]')!.addEventListener('click', () => {
    controller.toggleEdgeSlotDrawer('right-top');
  });
  container.querySelector('[data-left]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('left-top');
  });

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `Editor (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default EditorPanel;
