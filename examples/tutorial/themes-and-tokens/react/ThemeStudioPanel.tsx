/**
 * [EN] Switches `dark`/`light` via `controller.setTheme()` and overrides design tokens via `themeTokens`.
 * [KO] `controller.setTheme()`로 다크/라이트 테마를 전환하고 `themeTokens`로 브랜드 디자인 토큰을 덮어씁니다.
 */
import type { RedDokiaViewRenderProps } from 'reddokia';

export default function ThemeStudioPanel({
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const activeTheme = layoutState.themeId;

  return (
    <div style={{ padding: 20 }}>
      <h3>Built-in Theme &amp; Brand Tokens</h3>
      <p style={{ fontSize: 13, opacity: 0.85 }}>
        Active theme: <code>{activeTheme}</code>
      </p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button type="button" onClick={() => controller.setTheme('dark')}>
          Dark Theme
        </button>
        <button type="button" onClick={() => controller.setTheme('light')}>
          Light Theme
        </button>
      </div>
      <p style={{ fontSize: 12.5, opacity: 0.8 }}>
        <code>themeTokens</code> overrides individual CSS variables such as{' '}
        <code>accent: &apos;#6366f1&apos;</code> and{' '}
        <code>islandRadius: &apos;10px&apos;</code> on top of the active theme.
      </p>
    </div>
  );
}
