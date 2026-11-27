/**
 * [EN] Switches `dark`/`light` via `controller.setTheme()` and overrides design tokens via `themeTokens`.
 * [KO] `controller.setTheme()`로 다크/라이트 테마를 전환하고 `themeTokens`로 브랜드 디자인 토큰을 덮어씁니다.
 */
const TOKENS = [
  { name: '--rd-shell-bg', label: 'Shell Backdrop' },
  { name: '--rd-panel-bg', label: 'Side Panel Surface' },
  { name: '--rd-contents-bg', label: 'Contents Surface' },
  { name: '--rd-group-header-bg', label: 'Tab Header Bar' },
  { name: '--rd-accent', label: 'Brand Accent' },
  { name: '--rd-border', label: 'Border Divider' },
];

export default function TokenPreviewPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Live CSS Design Tokens</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 10 }}>
        {TOKENS.map((token) => (
          <div
            key={token.name}
            style={{
              padding: 10,
              borderRadius: 8,
              border: '1px solid var(--rd-border)',
              background: 'var(--rd-panel-bg)',
            }}
          >
            <div
              style={{
                height: 28,
                borderRadius: 5,
                marginBottom: 8,
                background: `var(${token.name})`,
                border: '1px solid var(--rd-border)',
              }}
            />
            <div style={{ fontSize: 12, fontWeight: 600 }}>{token.label}</div>
            <code style={{ fontSize: 11, opacity: 0.8 }}>{token.name}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
