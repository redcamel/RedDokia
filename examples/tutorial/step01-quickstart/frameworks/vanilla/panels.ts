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

export const LiveBoundsPanel: RedDokiaViewMountHandler = (
  container,
  { viewId, groupId, width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div class="rd-panel-col">
        <div><span class="rd-panel-badge rd-panel-badge--accent">LIVE GEOMETRY</span></div>
        <div class="rd-panel-card">
          <div class="rd-panel-viewport-label">Viewport Bounds</div>
          <div class="rd-panel-hero" data-size>${Math.round(width)} × ${Math.round(height)}px</div>
          <div class="rd-panel-mono-meta rd-panel-mono-meta--offset" data-meta>view: ${viewId} · group: ${groupId ?? 'floating'}</div>
        </div>
      </div>
      <div>
        <button type="button" class="rd-panel-btn" data-reset>Reset Layout</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  const metaEl = container.querySelector('[data-meta]')!;
  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    controller.resetLayout();
  });

  return {
    update: ({ viewId: vId, groupId: gId, width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
      metaEl.textContent = `view: ${vId} · group: ${gId ?? 'floating'}`;
    },
  };
};
