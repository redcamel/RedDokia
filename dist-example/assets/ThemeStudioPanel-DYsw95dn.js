var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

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
        <code>customTheme</code> overrides individual CSS variables such as{' '}
        <code>accent: &apos;#6366f1&apos;</code> and{' '}
        <code>islandRadius: &apos;10px&apos;</code> on top of the active theme.
      </p>
    </div>
  );
}
`;export{e as default};