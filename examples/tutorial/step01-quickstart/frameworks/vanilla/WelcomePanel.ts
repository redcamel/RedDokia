import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

export const WelcomePanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div class="rd-panel-col">
        <div><span class="rd-panel-badge rd-panel-badge--accent">STEP 01 · QUICKSTART</span></div>
        <h3 class="rd-panel-title">Declarative 2-Pane Workbench</h3>
        <p class="rd-panel-body">Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.</p>
      </div>
      <div class="rd-panel-row-between">
        <code class="rd-panel-code-readout" data-size>${Math.round(width)} × ${Math.round(height)}px</code>
        <button type="button" class="rd-panel-btn" data-eq>Equalize 50:50</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  container.querySelector('[data-eq]')!.addEventListener('click', () => {
    controller.equalizeSplit('qs-root');
  });

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default WelcomePanel;
