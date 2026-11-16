import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') with buttons to switch or toggle peripheral EdgeBar tool windows.
 * [KO] 좌측 3개 `leftEdgeBar` 뷰(`explorer`, `search`, `git`) 전환 및 슬롯 토글을 테스트하는 중앙 에디터 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>Editor (${Math.round(width)} × ${Math.round(height)}px)</h3>
      <ul>
        <li><strong>leftEdgeBar: ['explorer', 'search', 'git']</strong>: pins 3 tool windows to the left icon rail</li>
        <li>Click any icon on the left rail to switch tool windows, or click the active icon again to collapse the sidebar</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-exp>Open Explorer</button>
        <button type="button" data-search>Open Search</button>
        <button type="button" data-git>Open Source Control</button>
        <button type="button" data-left>Toggle Left Slot</button>
        <button type="button" data-right>Toggle Right Inspector</button>
        <button type="button" data-bottom>Toggle Bottom Terminal</button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  container.querySelector('[data-exp]')!.addEventListener('click', () => {
    controller.activateView('explorer');
  });
  container.querySelector('[data-search]')!.addEventListener('click', () => {
    controller.activateView('search');
  });
  container.querySelector('[data-git]')!.addEventListener('click', () => {
    controller.activateView('git');
  });
  container.querySelector('[data-left]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('left-top');
  });
  container.querySelector('[data-right]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('right-top');
  });
  container.querySelector('[data-bottom]')!.addEventListener('click', () => {
    controller.toggleEdgeSlot('bottom');
  });

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `Editor (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default EditorPanel;
