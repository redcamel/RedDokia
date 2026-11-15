import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] Interactive control center for runtime theme switching (`setTheme`) and i18n locale switching (`setLocale`).
 * [KO] 런타임 테마 전환(`setTheme`)과 다국어 로케일 전환(`setLocale`)을 제어하는 스튜디오 패널입니다.
 */
export function ThemeStudioPanel({
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const activeTheme = layoutState.themeId;
  const activeLocale = controller.getLocale();

  const btnStyle = (active: boolean) => ({
    padding: '7px 14px',
    borderRadius: 6,
    border: active
      ? '1px solid var(--rd-accent)'
      : '1px solid var(--rd-border)',
    background: active
      ? 'color-mix(in srgb, var(--rd-accent) 18%, transparent)'
      : 'var(--rd-panel-bg)',
    color: 'var(--rd-text-main)',
    fontWeight: 600,
    fontSize: 12,
    cursor: 'pointer',
  });

  return (
    <div
      style={{
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        fontSize: 13,
        color: 'var(--rd-text-main)',
      }}
    >
      <div>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
          Theme &amp; i18n Studio
        </div>
        <div style={{ color: 'var(--rd-text-muted)', fontSize: 12 }}>
          Switch built-in themes and UI languages at runtime, or override
          specific design tokens and dictionary strings via props.
        </div>
      </div>

      {/* 1. Built-in Theme Switcher */}
      <div
        style={{
          padding: 12,
          borderRadius: 8,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontWeight: 600 }}>1. Built-in Theme</span>
          <code style={{ fontSize: 11, color: 'var(--rd-accent)' }}>
            themeId: &apos;{activeTheme}&apos;
          </code>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            style={btnStyle(activeTheme === 'dark')}
            onClick={() => controller.setTheme('dark')}
          >
            Dark Theme
          </button>
          <button
            type="button"
            style={btnStyle(activeTheme === 'light')}
            onClick={() => controller.setTheme('light')}
          >
            Light Theme
          </button>
        </div>
      </div>

      {/* 2. Runtime Locale Switcher */}
      <div
        style={{
          padding: 12,
          borderRadius: 8,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontWeight: 600 }}>2. Runtime Locale (i18n)</span>
          <code style={{ fontSize: 11, color: 'var(--rd-accent-teal)' }}>
            getLocale(): &apos;{activeLocale}&apos;
          </code>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            style={btnStyle(activeLocale === 'ko')}
            onClick={() => controller.setLocale('ko')}
          >
            한국어 (ko)
          </button>
          <button
            type="button"
            style={btnStyle(activeLocale === 'en')}
            onClick={() => controller.setLocale('en')}
          >
            English (en)
          </button>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--rd-text-muted)' }}>
          Tip: After switching, open the TopBar <strong>View / Layout</strong>{' '}
          menus or right-click any tab header to compare Korean vs. English UI
          labels!
        </div>
      </div>

      {/* 3. Token & String Overrides */}
      <div
        style={{
          padding: 12,
          borderRadius: 8,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          fontSize: 12,
          lineHeight: 1.6,
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: 4 }}>
          3. Granular Prop Overrides
        </div>
        <div style={{ color: 'var(--rd-text-muted)' }}>
          Pass{' '}
          <code>{`customTheme={{ accent: '#8b5cf6', islandRadius: '12px' }}`}</code>{' '}
          to override individual CSS tokens on top of the active theme, and{' '}
          <code>{`localeStrings={{ emptyCenterMessage: '...' }}`}</code> to
          customize specific UI labels without replacing the entire dictionary.
        </div>
      </div>
    </div>
  );
}
