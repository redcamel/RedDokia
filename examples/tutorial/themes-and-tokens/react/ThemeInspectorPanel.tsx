/**
 * [EN] Inspects shared `themeTokens`, the active `themes[id]` definition, and the final resolved `--rd-*` CSS variables live.
 * [KO] 공통 `themeTokens`, 현재 활성 테마 `themes[id]` 정의, 최종 적용된 `--rd-*` CSS 스와치를 구분해 실시간으로 보여줍니다.
 */
import type { RedDokiaViewRenderProps } from 'reddokia';

const SHARED_THEME_TOKENS: ReadonlyArray<{ key: string; value: string }> = [
  { key: 'islandRadius', value: '10px' },
];

const THEME_DEFINITIONS: Record<
  string,
  ReadonlyArray<{ key: string; value: string }>
> = {
  dark: [{ key: 'accent', value: '#818cf8' }],
  light: [{ key: 'accent', value: '#4f46e5' }],
  ocean: [
    { key: 'base', value: 'dark' },
    { key: 'islandRadius', value: '16px' },
    { key: 'shellBg', value: '#07131f' },
    { key: 'panelBg', value: '#0c1f33' },
    { key: 'contentsBg', value: '#0a1929' },
    { key: 'groupHeaderBg', value: '#102840' },
    { key: 'accent', value: '#38bdf8' },
    { key: 'border', value: '#1e3a5f' },
  ],
  warmPaper: [
    { key: 'base', value: 'light' },
    { key: 'islandRadius', value: '6px' },
    { key: 'shellBg', value: '#f5efe6' },
    { key: 'panelBg', value: '#fbf8f3' },
    { key: 'contentsBg', value: '#fffdf9' },
    { key: 'groupHeaderBg', value: '#efe7da' },
    { key: 'accent', value: '#b45309' },
    { key: 'border', value: '#dfd3c3' },
  ],
};

const CSS_SWATCHES = [
  { name: '--rd-shell-bg', label: 'Shell Backdrop' },
  { name: '--rd-panel-bg', label: 'Side Panel Surface' },
  { name: '--rd-contents-bg', label: 'Contents Surface' },
  { name: '--rd-group-header-bg', label: 'Tab Header Bar' },
  { name: '--rd-accent', label: 'Brand Accent' },
  { name: '--rd-border', label: 'Border Divider' },
] as const;

export default function ThemeInspectorPanel({
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const activeTheme = layoutState.themeId;
  const activeShape = controller.getPanelShape();
  const activeEntries = THEME_DEFINITIONS[activeTheme] ?? [];
  const overriddenKeys = new Set(activeEntries.map((entry) => entry.key));
  const cardRadius = activeShape === 'sharp' ? 0 : 'var(--rd-island-radius)';

  return (
    <div style={{ padding: 18, lineHeight: 1.65, display: 'grid', gap: 16 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
          padding: '8px 12px',
          borderRadius: cardRadius,
          border: '1px solid var(--rd-border)',
          background: 'var(--rd-panel-bg)',
          fontSize: 13.5,
        }}
      >
        <span>
          Active <code>panelShape</code>: <strong>{activeShape}</strong>
        </span>
        <code style={{ opacity: 0.8 }}>
          {activeShape === 'sharp'
            ? 'border-radius: 0px · shadow: none'
            : 'border-radius: var(--rd-island-radius)'}
        </code>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 12,
        }}
      >
        <section
          style={{
            padding: '12px 14px',
            borderRadius: 'var(--rd-island-radius)',
            border: '1px solid var(--rd-border)',
            background: 'var(--rd-panel-bg)',
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>
            1. Shared <code>themeTokens</code>
          </div>
          <div style={{ fontSize: 13, opacity: 0.75, marginBottom: 10 }}>
            Common defaults applied across every theme
          </div>
          <div style={{ display: 'grid', gap: 6, fontSize: 14 }}>
            {SHARED_THEME_TOKENS.map((item) => {
              const isOverridden = overriddenKeys.has(item.key);
              return (
                <div
                  key={item.key}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    opacity: isOverridden ? 0.55 : 1,
                  }}
                >
                  <code>{item.key}</code>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <code
                      style={{
                        textDecoration: isOverridden ? 'line-through' : undefined,
                      }}
                    >
                      {item.value}
                    </code>
                    {isOverridden && (
                      <span style={{ fontSize: 12, color: 'var(--rd-accent)' }}>
                        overridden
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section
          style={{
            padding: '12px 14px',
            borderRadius: 'var(--rd-island-radius)',
            border: '1px solid var(--rd-border)',
            background: 'var(--rd-panel-bg)',
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>
            2. Active <code>themes.{activeTheme}</code>
          </div>
          <div style={{ fontSize: 13, opacity: 0.75, marginBottom: 10 }}>
            Theme-specific tokens (overrides <code>themeTokens</code>)
          </div>
          <div style={{ display: 'grid', gap: 5, fontSize: 14 }}>
            {activeEntries.map((item) => (
              <div
                key={item.key}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <code>{item.key}</code>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {item.value.startsWith('#') && (
                    <span
                      style={{
                        width: 11,
                        height: 11,
                        borderRadius: 3,
                        background: item.value,
                        border: '1px solid var(--rd-border)',
                        display: 'inline-block',
                      }}
                    />
                  )}
                  <code>{item.value}</code>
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
          3. Resolved CSS Swatches
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))',
            gap: 10,
          }}
        >
          {CSS_SWATCHES.map((token) => (
            <div
              key={token.name}
              style={{
                padding: 10,
                borderRadius: 'var(--rd-island-radius)',
                border: '1px solid var(--rd-border)',
                background: 'var(--rd-panel-bg)',
              }}
            >
              <div
                style={{
                  height: 24,
                  borderRadius: 5,
                  marginBottom: 8,
                  background: `var(${token.name})`,
                  border: '1px solid var(--rd-border)',
                }}
              />
              <div style={{ fontSize: 14, fontWeight: 600 }}>{token.label}</div>
              <code style={{ fontSize: 13, opacity: 0.8 }}>{token.name}</code>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
