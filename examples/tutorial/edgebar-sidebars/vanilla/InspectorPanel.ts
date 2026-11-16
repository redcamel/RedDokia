import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Right EdgeBar tool window ('inspector') pinned to the `right-top` EdgeSlot.
 * [KO] `rightEdgeBar`에 등록된 우측 인스펙터 툴 윈도우 DOM 마운트 핸들러입니다.
 */
const InspectorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Inspector</h3>
      <ul>
        <li>Slot: <code>right-top</code> (<code>rightEdgeBar</code>)</li>
        <li data-size>Size: ${Math.round(width)} × ${Math.round(height)}px</li>
        <li>Locked against external tab drag-and-drop merging</li>
      </ul>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `Size: ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default InspectorPanel;
