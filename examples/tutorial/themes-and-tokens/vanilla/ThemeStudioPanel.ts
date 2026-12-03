/**
 * [EN] Switches between built-in (`dark`, `light`) and custom (`ocean`, `warmPaper`) themes via `controller.setTheme()` and toggles `panelShape` (`rounded` | `sharp`) via `controller.setPanelShape()`.
 * [KO] `controller.setTheme()`로 내장·커스텀 테마를 전환하고 `controller.setPanelShape()`로 패널 모서리 형태(`rounded` | `sharp`)를 실시간 전환합니다.
 */
import type {
  RedDokiaPanelShape,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const THEME_PRESETS = [
  { id: 'dark', label: 'Dark', meta: 'built-in · accent #818cf8 · radius 10px' },
  { id: 'light', label: 'Light', meta: 'built-in · accent #4f46e5 · radius 10px' },
  { id: 'ocean', label: 'Ocean', meta: 'base: dark · accent #38bdf8 · radius 16px' },
  { id: 'warmPaper', label: 'Warm Paper', meta: 'base: light · accent #b45309 · radius 6px' },
] as const;

const SHAPE_PRESETS: ReadonlyArray<{
  id: RedDokiaPanelShape;
  label: string;
  desc: string;
}> = [
  { id: 'rounded', label: 'Rounded', desc: 'Island radius + subtle shadow' },
  { id: 'sharp', label: 'Sharp', desc: '0px crisp square corners · flat' },
];

const ThemeStudioPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Themes &amp; Token Cascade</h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        Active theme: <code data-theme></code>. Switch built-in or custom
        <code>themes</code> via <code>controller.setTheme()</code>; shared
        <code>themeTokens</code> cascade underneath.
      </p>
      <div data-buttons style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px"></div>
      <h4 style="margin: 0 0 6px; font-size: 14px">Panel Shape (<code>panelShape</code>)</h4>
      <div data-shape-buttons style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px"></div>
      <div data-summary-card style="padding: 10px 12px; margin-bottom: 12px; border-radius: var(--rd-island-radius); border: 1px solid var(--rd-border); background: var(--rd-group-header-bg); font-size: 14px; line-height: 1.6">
        <div style="font-weight: 600; margin-bottom: 4px">
          Cascade: <code>base</code> → <code>themeTokens</code> → <code>themes[id]</code>
        </div>
        <div data-meta style="opacity: 0.85"></div>
        <div style="opacity: 0.85; margin-top: 4px">Shape: <code data-shape></code> (<span data-shape-desc></span>)</div>
      </div>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try switching themes and toggling <code>Rounded</code> /
        <code>Sharp</code> to compare island radius and square IDE corners live.
      </p>
    </div>
  `;

  const themeEl = container.querySelector<HTMLElement>('[data-theme]')!;
  const buttonsEl = container.querySelector<HTMLElement>('[data-buttons]')!;
  const shapeButtonsEl = container.querySelector<HTMLElement>('[data-shape-buttons]')!;
  const summaryCardEl = container.querySelector<HTMLElement>('[data-summary-card]')!;
  const metaEl = container.querySelector<HTMLElement>('[data-meta]')!;
  const shapeEl = container.querySelector<HTMLElement>('[data-shape]')!;
  const shapeDescEl = container.querySelector<HTMLElement>('[data-shape-desc]')!;

  const buttons = THEME_PRESETS.map((preset) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = preset.label;
    btn.addEventListener('click', () => {
      // [EN] Switch to any built-in or custom theme registered in `themes` at runtime
      // [KO] 내장 테마 또는 `themes`에 등록된 커스텀 테마로 런타임 즉시 전환
      currentProps.controller.setTheme(preset.id);
    });
    buttonsEl.appendChild(btn);
    return { preset, btn };
  });

  const shapeButtons = SHAPE_PRESETS.map((shape) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = shape.label;
    btn.addEventListener('click', () => {
      // [EN] Toggle between rounded island panels and sharp 0px IDE corners
      // [KO] 둥근 아일랜드 패널과 0px 직각 IDE 모서리를 런타임 전환
      currentProps.controller.setPanelShape(shape.id);
    });
    shapeButtonsEl.appendChild(btn);
    return { shape, btn };
  });

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const activeTheme = props.layoutState.themeId;
    const activeShape = props.controller.getPanelShape();
    themeEl.textContent = activeTheme;

    const activePreset =
      THEME_PRESETS.find((preset) => preset.id === activeTheme) ??
      THEME_PRESETS[0];
    metaEl.textContent = activePreset.meta;

    const activeShapePreset =
      SHAPE_PRESETS.find((shape) => shape.id === activeShape) ??
      SHAPE_PRESETS[0];
    shapeEl.textContent = activeShape;
    shapeDescEl.textContent = activeShapePreset.desc;
    summaryCardEl.style.borderRadius =
      activeShape === 'sharp' ? '0px' : 'var(--rd-island-radius)';

    for (const { preset, btn } of buttons) {
      const isActive = preset.id === activeTheme;
      btn.style.fontWeight = isActive ? '700' : '400';
      btn.style.borderColor = isActive ? 'var(--rd-accent)' : '';
    }

    for (const { shape, btn } of shapeButtons) {
      const isActive = shape.id === activeShape;
      btn.style.fontWeight = isActive ? '700' : '400';
      btn.style.borderColor = isActive ? 'var(--rd-accent)' : '';
    }
  };

  syncDom(initialProps);

  return { update: syncDom };
};

export default ThemeStudioPanel;
