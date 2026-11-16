import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') comparing a docked push sidebar (`left-top`) against a slide-over drawer (`right-top`).
 * [KO] 고정 도킹 사이드바(`left-top`)와 슬라이드 오버 드로어(`right-top`)의 동작 차이를 비교하는 중앙 에디터 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title>Editor (${Math.round(width)} × ${Math.round(height)}px)</h3>
      <ul>
        <li><strong>Slide-Over Drawer</strong> (<code>drawer: true</code>): floats over the workspace without changing the editor width above</li>
        <li>Use the right EdgeBar icon or the header Drawer mode button to open, collapse, or switch between Drawer and Pinned Grid Dock modes</li>
      </ul>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `Editor (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default EditorPanel;
