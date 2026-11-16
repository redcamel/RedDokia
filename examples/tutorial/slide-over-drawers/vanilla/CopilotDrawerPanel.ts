import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Right slide-over drawer panel ('copilot-drawer') configured via `drawer: true`.
 * [KO] 우측 슬라이드 오버 드로어('copilot-drawer')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const CopilotDrawerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Copilot Drawer</h3>
      <ul>
        <li>Slot: <code>right-top</code> (<code>drawer: true</code>)</li>
        <li data-size>Size: ${Math.round(width)} × ${Math.round(height)}px</li>
        <li>Slides over the workspace without shrinking the center editor</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-close>Close Drawer</button>
        <button type="button" data-mode>Switch Mode (Drawer ↔ Docked)</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container.querySelector('[data-close]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('right-top');
  });
  container.querySelector('[data-mode]')!.addEventListener('click', () => {
    controller.toggleEdgeSlotDrawer('right-top');
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `Size: ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default CopilotDrawerPanel;
