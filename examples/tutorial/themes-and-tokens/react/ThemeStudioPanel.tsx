/**
 * [EN] Switches between built-in (`dark`, `light`) and custom (`ocean`, `warmPaper`) themes via `controller.setTheme()` and toggles `panelShape` (`rounded` | `sharp`) via `controller.setPanelShape()`.
 * [KO] `controller.setTheme()`로 내장·커스텀 테마를 전환하고 `controller.setPanelShape()`로 패널 모서리 형태(`rounded` | `sharp`)를 실시간 전환합니다.
 */
import type { RedDokiaPanelShape, RedDokiaViewRenderProps } from 'reddokia';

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

export default function ThemeStudioPanel({
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  // [EN] Read the active theme ID and panel shape preset reactively
  // [KO] 반응형 `layoutState.themeId`와 `controller.getPanelShape()`를 읽어옵니다
  const activeTheme = layoutState.themeId;
  const activeShape = controller.getPanelShape();
  const activePreset =
    THEME_PRESETS.find((preset) => preset.id === activeTheme) ??
    THEME_PRESETS[0];
  const activeShapePreset =
    SHAPE_PRESETS.find((shape) => shape.id === activeShape) ?? SHAPE_PRESETS[0];

  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Themes &amp; Token Cascade</h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        Active theme: <code>{activeTheme}</code>. Switch built-in or custom{' '}
        <code>themes</code> via <code>controller.setTheme()</code>; shared{' '}
        <code>themeTokens</code> cascade underneath.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        {THEME_PRESETS.map((preset) => {
          const isActive = activeTheme === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              // [EN] Switch to any built-in or custom theme registered in `themes` at runtime
              // [KO] 내장 테마 또는 `themes`에 등록된 커스텀 테마로 런타임 즉시 전환
              onClick={() => controller.setTheme(preset.id)}
              style={{
                fontWeight: isActive ? 700 : 400,
                borderColor: isActive ? 'var(--rd-accent)' : undefined,
              }}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <h4 style={{ margin: '0 0 6px', fontSize: 14 }}>Panel Shape (<code>panelShape</code>)</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {SHAPE_PRESETS.map((shape) => {
          const isActive = activeShape === shape.id;
          return (
            <button
              key={shape.id}
              type="button"
              // [EN] Toggle between rounded island panels and sharp 0px IDE corners
              // [KO] 둥근 아일랜드 패널과 0px 직각 IDE 모서리를 런타임 전환
              onClick={() => controller.setPanelShape(shape.id)}
              style={{
                fontWeight: isActive ? 700 : 400,
                borderColor: isActive ? 'var(--rd-accent)' : undefined,
              }}
            >
              {shape.label}
            </button>
          );
        })}
      </div>

      <div
        style={{
          padding: '10px 12px',
          marginBottom: 12,
          borderRadius: activeShape === 'sharp' ? 0 : 'var(--rd-island-radius)',
          border: '1px solid var(--rd-border)',
          background: 'var(--rd-group-header-bg)',
          fontSize: 14,
          lineHeight: 1.6,
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: 4 }}>
          Cascade: <code>base</code> → <code>themeTokens</code> →{' '}
          <code>themes[id]</code>
        </div>
        <div style={{ opacity: 0.85 }}>{activePreset.meta}</div>
        <div style={{ opacity: 0.85, marginTop: 4 }}>
          Shape: <code>{activeShape}</code> ({activeShapePreset.desc})
        </div>
      </div>

      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Try switching themes and toggling <code>Rounded</code> /{' '}
        <code>Sharp</code> to compare island radius and square IDE corners live.
      </p>
    </div>
  );
}
