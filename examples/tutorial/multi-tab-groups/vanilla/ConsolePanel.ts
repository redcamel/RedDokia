import type { RedDokiaViewMountHandler } from 'reddokia';

const ConsolePanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Console</h3>
      <ul>
        <li data-size>Slot: <code>bottom</code> (${Math.round(width)} × ${Math.round(height)}px)</li>
        <li>Grouped with <code>Problems</code> inside <code>bottom: { views: ['console', 'problems'], activeViewId: 'problems' }</code></li>
      </ul>
      <button type="button" data-problems>Switch to Problems Tab</button>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container
    .querySelector('[data-problems]')!
    .addEventListener('click', () => controller.activateView('problems'));

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.innerHTML = `Slot: <code>bottom</code> (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default ConsolePanel;
