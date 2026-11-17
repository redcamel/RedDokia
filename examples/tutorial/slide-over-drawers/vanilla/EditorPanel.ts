import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') comparing a docked push sidebar (`leftTopEdgeBar`) against a slide-over drawer (`rightTopEdgeBar`).
 * [KO] 고정 도킹 사이드바(`leftTopEdgeBar`)와 슬라이드 오버 드로어(`rightTopEdgeBar`)의 동작 차이를 비교하는 중앙 에디터 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>Editor (${Math.round(initialProps.width)} × ${Math.round(initialProps.height)}px)</h3>
      <ul>
        <li><strong>Slide-Over Drawer</strong> (<code>drawer: true</code>): floats over the workspace without changing the editor width above</li>
        <li>Use the right EdgeBar icon, the header Drawer mode button, or the controller actions below to open, collapse, or switch between Drawer and Pinned Grid Dock modes</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-toggle-slot>Toggle Right Drawer (toggleEdgeSlot)</button>
        <button type="button" data-toggle-drawer>Switch Drawer / Pinned Mode (toggleEdgeSlotDrawer)</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container
    .querySelector('[data-toggle-slot]')
    ?.addEventListener('click', () =>
      currentProps.controller.toggleEdgeSlot('right-top')
    );
  container
    .querySelector('[data-toggle-drawer]')
    ?.addEventListener('click', () =>
      currentProps.controller.toggleEdgeSlotDrawer('right-top')
    );

  return {
    update: (nextProps) => {
      currentProps = nextProps;
      titleEl.textContent = `Editor (${Math.round(nextProps.width)} × ${Math.round(nextProps.height)}px)`;
    },
  };
};

export default EditorPanel;
