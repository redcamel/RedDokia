/** Step 01 — Svelte 5 Panel Components (`reddokia/svelte`) */
import type { RedDokiaViewRenderProps } from 'reddokia/svelte';
import '../../../panelStyles.css';

interface SveltePanelOptions {
  target: HTMLElement;
  props: RedDokiaViewRenderProps;
}

export function WelcomePanel({ target, props }: SveltePanelOptions) {
  let currentProps = props;

  const root = document.createElement('div');
  root.className = 'rd-panel-root rd-panel-root--between';

  const topCol = document.createElement('div');
  topCol.className = 'rd-panel-col';
  topCol.innerHTML = `
    <div><span class="rd-panel-badge rd-panel-badge--accent">STEP 01 · QUICKSTART</span></div>
    <h3 class="rd-panel-title">Declarative 2-Pane Workbench</h3>
    <p class="rd-panel-body">Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.</p>
  `;

  const footer = document.createElement('div');
  footer.className = 'rd-panel-row-between';

  const readout = document.createElement('code');
  readout.className = 'rd-panel-code-readout';

  const eqBtn = document.createElement('button');
  eqBtn.type = 'button';
  eqBtn.className = 'rd-panel-btn';
  eqBtn.textContent = 'Equalize 50:50';
  eqBtn.addEventListener('click', () =>
    currentProps.controller.equalizeSplit('qs-root')
  );

  footer.append(readout, eqBtn);
  root.append(topCol, footer);
  target.appendChild(root);

  const sync = (next: RedDokiaViewRenderProps) => {
    currentProps = next;
    readout.textContent = `${Math.round(next.width)} × ${Math.round(next.height)}px`;
  };
  sync(props);

  return {
    $set(next: Partial<RedDokiaViewRenderProps>) {
      sync({ ...currentProps, ...next });
    },
    $destroy() {
      root.remove();
    }
  };
}

export function LiveBoundsPanel({ target, props }: SveltePanelOptions) {
  let currentProps = props;

  const root = document.createElement('div');
  root.className = 'rd-panel-root rd-panel-root--between';

  const topCol = document.createElement('div');
  topCol.className = 'rd-panel-col';

  const badgeWrap = document.createElement('div');
  badgeWrap.innerHTML =
    '<span class="rd-panel-badge rd-panel-badge--accent">LIVE GEOMETRY</span>';

  const card = document.createElement('div');
  card.className = 'rd-panel-card';

  const lbl = document.createElement('div');
  lbl.className = 'rd-panel-viewport-label';
  lbl.textContent = 'Viewport Bounds';

  const hero = document.createElement('div');
  hero.className = 'rd-panel-hero';

  const meta = document.createElement('div');
  meta.className = 'rd-panel-mono-meta rd-panel-mono-meta--offset';

  card.append(lbl, hero, meta);
  topCol.append(badgeWrap, card);

  const footer = document.createElement('div');
  const rstBtn = document.createElement('button');
  rstBtn.type = 'button';
  rstBtn.className = 'rd-panel-btn';
  rstBtn.textContent = 'Reset Layout';
  rstBtn.addEventListener('click', () => currentProps.controller.resetLayout());
  footer.appendChild(rstBtn);

  root.append(topCol, footer);
  target.appendChild(root);

  const sync = (next: RedDokiaViewRenderProps) => {
    currentProps = next;
    hero.textContent = `${Math.round(next.width)} × ${Math.round(next.height)}px`;
    meta.textContent = `view: ${next.viewId} · group: ${next.groupId ?? 'floating'}`;
  };
  sync(props);

  return {
    $set(next: Partial<RedDokiaViewRenderProps>) {
      sync({ ...currentProps, ...next });
    },
    $destroy() {
      root.remove();
    }
  };
}
