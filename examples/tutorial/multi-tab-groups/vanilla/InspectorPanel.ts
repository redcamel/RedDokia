import type { RedDokiaViewMountHandler } from 'reddokia';

const InspectorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Inspector</h3>
      <ul>
        <li data-size>Slot: <code>right</code> (${Math.round(width)} × ${Math.round(height)}px)</li>
        <li>Configured via <code>right: { views: ['inspector'], size: 220 }</code></li>
      </ul>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.innerHTML = `Slot: <code>right</code> (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default InspectorPanel;
