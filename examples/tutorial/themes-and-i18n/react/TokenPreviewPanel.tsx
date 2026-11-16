import type { RedDokiaViewRenderProps } from 'reddokia/react';

const TOKEN_ITEMS = [
  { name: '--rd-editor-bg', label: 'Editor Background', isColor: true },
  { name: '--rd-panel-bg', label: 'Panel Background', isColor: true },
  { name: '--rd-accent', label: 'Primary Accent', isColor: true },
  { name: '--rd-border', label: 'Border Stroke', isColor: true },
  { name: '--rd-island-radius', label: 'Island Radius', isColor: false },
];

/**
 * [EN] Live CSS Design Token inspector displaying active theme variables (`--rd-*`) with visual swatches.
 * [KO] 현재 활성 테마의 주요 CSS 디자인 토큰(`--rd-*`)을 실시간 컬러 스와치로 보여주는 프리뷰 패널입니다.
 */
export default function TokenPreviewPanel({ layoutState }: RedDokiaViewRenderProps) {
  return (
    <div
      style={{
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        fontSize: 12,
        color: 'var(--rd-text-main)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ fontWeight: 700, fontSize: 13 }}>Token Preview</span>
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 999,
            background: 'color-mix(in srgb, var(--rd-accent) 16%, transparent)',
            color: 'var(--rd-accent)',
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          {layoutState.themeId}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {TOKEN_ITEMS.map((token) => (
          <div
            key={token.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 10px',
              borderRadius: 'var(--rd-island-radius, 8px)',
              background: 'var(--rd-editor-bg)',
              border: '1px solid var(--rd-border)',
            }}
          >
            <div>
              <div style={{ fontWeight: 600 }}>{token.label}</div>
              <code style={{ fontSize: 11, color: 'var(--rd-text-muted)' }}>
                {token.name}
              </code>
            </div>
            {token.isColor ? (
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  background: `var(${token.name})`,
                  border: '1px solid var(--rd-border)',
                  flexShrink: 0,
                }}
              />
            ) : (
              <span
                style={{
                  padding: '3px 8px',
                  borderRadius: 'var(--rd-island-radius)',
                  border: '1.5px solid var(--rd-accent)',
                  fontSize: 10.5,
                  color: 'var(--rd-accent)',
                  fontWeight: 600,
                }}
              >
                radius
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
