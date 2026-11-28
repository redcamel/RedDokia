import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Lightweight Vanilla responsive viewport panel driven directly by `width`, `height`, `active`, and `visible` props.
 * [KO] `width`, `height`, `active`, `visible` props만으로 실시간 크기와 브레이크포인트를 표시하는 Vanilla 반응형 패널입니다.
 */
const ResponsiveViewPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div style="width: 100%; height: 100%; padding: 20px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px">
      <h3 style="margin: 0">Responsive Viewport — <span data-mode></span></h3>
      <p style="margin: 0; opacity: 0.85">
        Size: <strong data-size></strong> · Active: <strong data-active></strong> · Visible: <strong data-visible></strong>
      </p>
      <div data-box style="flex: 1; min-height: 0; border-radius: 8px; background: rgba(15, 18, 24, 0.55); display: grid; place-items: center; text-align: center; padding: 16px">
        <div>
          <div data-big style="font-size: 24px; font-weight: 700"></div>
          <div data-hint style="font-size: 13px; opacity: 0.75; margin-top: 4px"></div>
        </div>
      </div>
    </div>
  `;

  const modeEl = container.querySelector('[data-mode]') as HTMLElement;
  const sizeEl = container.querySelector('[data-size]') as HTMLElement;
  const activeEl = container.querySelector('[data-active]') as HTMLElement;
  const visibleEl = container.querySelector('[data-visible]') as HTMLElement;
  const boxEl = container.querySelector('[data-box]') as HTMLElement;
  const bigEl = container.querySelector('[data-big]') as HTMLElement;
  const hintEl = container.querySelector('[data-hint]') as HTMLElement;

  const render = (p: RedDokiaViewRenderProps) => {
    const w = Math.round(p.width);
    const h = Math.round(p.height);
    const mode = w < 360 ? 'Compact' : w < 600 ? 'Standard' : 'Wide';
    const modeColor = w < 360 ? '#f59e0b' : w < 600 ? '#3b82f6' : '#10b981';

    modeEl.textContent = mode;
    modeEl.style.color = modeColor;
    sizeEl.textContent = `${w} × ${h}px`;
    activeEl.textContent = String(p.active);
    visibleEl.textContent = String(p.visible !== false);
    boxEl.style.border = `1px dashed ${modeColor}`;
    bigEl.textContent = `${w} × ${h}px`;
    bigEl.style.color = modeColor;
    hintEl.textContent = `Breakpoint: ${mode} (<360 Compact · <600 Standard · ≥600 Wide)`;
  };

  render(initialProps);
  return { update: render };
};

export default ResponsiveViewPanel;
