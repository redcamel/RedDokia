/**
 * [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
 * [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
 */
import { RedDokiaIcons, getRedDokiaIconSvg } from 'reddokia';
import type { RedDokiaViewRenderProps } from 'reddokia/react';

const iconNames = Object.values(RedDokiaIcons);

export default function EditorAPanel({ viewId, viewSchema }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSchema?.title || viewId}</h3>
      <ul>
        <li>
          Props: <code>viewId: {viewId}</code> · <code>closable: {String(viewSchema?.closable !== false)}</code>
        </li>
        <li>
          Multi-tab array shorthand: <code>{`['editor-a', 'editor-b']`}</code>
        </li>
        <li>
          Uses a custom SVG path (<code>icon: &apos;../favicon.svg&apos;</code>)
          for the tab icon
        </li>
        <li>
          Click tab headers to switch tabs, or drag any tab header to reorder or
          split groups
        </li>
      </ul>

      <h4 style={{ marginTop: 20, marginBottom: 8 }}>
        Built-in <code>RedDokiaIcons</code> ({iconNames.length})
      </h4>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: 8,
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
              padding: '6px 10px',
              border: '1px solid var(--rd-border)',
              borderRadius: 6,
              fontSize: 14,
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
