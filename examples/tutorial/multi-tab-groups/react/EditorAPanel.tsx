/**
 * [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
 * [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
 */
import { RedDokiaIcons, getRedDokiaIconSvg } from 'reddokia';
import type { RedDokiaViewRenderProps } from 'reddokia/react';

const iconNames = Object.values(RedDokiaIcons);

export default function EditorAPanel({ viewId, viewSchema }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title || viewId}</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Stacked via multi-tab array shorthand{' '}
        <code>{`['editor-a', 'editor-b']`}</code>. Its tab icon loads an
        external URL path directly (<code>icon: &apos;../favicon.svg&apos;</code>).
      </p>
      <p style={{ margin: '0 0 14px', fontSize: 14, opacity: 0.65 }}>
        Click tab headers to switch tabs, or drag any tab header to reorder or
        split groups.
      </p>

      <h4 style={{ margin: '0 0 8px', fontSize: 13, opacity: 0.8 }}>
        Built-in <code>RedDokiaIcons</code> ({iconNames.length})
      </h4>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: 6,
        }}
      >
        {iconNames.map((name) => (
          <div
            key={name}
            title={`RedDokiaIcons.${name}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '5px 8px',
              border: '1px solid var(--rd-border)',
              borderRadius: 6,
              fontSize: 13,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                color: 'var(--rd-accent)',
                flexShrink: 0,
              }}
              dangerouslySetInnerHTML={{ __html: getRedDokiaIconSvg(name, 16) }}
            />
            <code
              style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {name}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
}
