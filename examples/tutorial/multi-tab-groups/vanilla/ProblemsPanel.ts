import type { RedDokiaViewMountHandler } from 'reddokia';

const ProblemsPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Problems</h3>
      <ul>
        <li data-size>Selected initially via <code>activeViewId: 'problems'</code> in the <code>bottom</code> group (${Math.round(width)} × ${Math.round(height)}px)</li>
        <li>Without <code>activeViewId</code>, the first view in <code>views</code> is selected by default</li>
      </ul>
      <button type="button" data-console>Switch to Console Tab</button>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container
    .querySelector('[data-console]')!
    .addEventListener('click', () => controller.activateView('console'));

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.innerHTML = `Selected initially via <code>activeViewId: 'problems'</code> in the <code>bottom</code> group (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default ProblemsPanel;
