import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const rootStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 20,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  overflow: 'auto'
};

const btnStyle: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer'
};

export const DirtyDocPanel: React.FC<RedDokiaViewRenderProps> = ({ viewSpec, controller }) => {
  const [content, setContent] = React.useState('{\n  "msaa": 4,\n  "hdrToneMapping": "aces"\n}');
  const isDirty = Boolean(viewSpec?.dirty);

  return (
    <div style={rootStyle}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '-0.015em',
              lineHeight: 1.35
            }}
          >
            AppConfig.json
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: 26,
              boxSizing: 'border-box',
              padding: '4px 10px',
              borderRadius: 999,
              border: '1px solid var(--rd-border)',
              fontFamily: 'var(--rd-font-mono)',
              fontSize: 12,
              fontWeight: 600,
              color: isDirty ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)'
            }}
          >
            {isDirty ? '● Unsaved' : '✓ Saved'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => controller.setViewDirty('dirty-doc', false)}
          style={{
            ...btnStyle,
            borderColor: isDirty ? 'var(--rd-accent)' : 'var(--rd-border)',
            background: isDirty ? 'var(--rd-accent)' : 'var(--rd-group-header-bg)',
            color: isDirty ? '#ffffff' : 'var(--rd-text-muted)'
          }}
        >
          Save Changes
        </button>
      </div>

      <textarea
        value={content}
        onChange={e => {
          setContent(e.target.value);
          controller.setViewDirty('dirty-doc', true);
        }}
        style={{
          flex: 1,
          minHeight: 110,
          padding: '14px 16px',
          borderRadius: 10,
          border: '1px solid var(--rd-border)',
          background: 'var(--rd-panel-bg)',
          color: 'var(--rd-text-main)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 13,
          lineHeight: 1.65,
          resize: 'none'
        }}
      />
    </div>
  );
};

export const DiagnosticsBadgePanel: React.FC<RedDokiaViewRenderProps> = ({ viewSpec, controller }) => {
  const count = typeof viewSpec?.badge === 'number' ? viewSpec.badge : Number(viewSpec?.badge || 0);
  return (
    <div style={rootStyle}>
      <div
        style={{
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '-0.015em',
          lineHeight: 1.35,
          fontVariantNumeric: 'tabular-nums'
        }}
      >
        Live Tab Badge Count: {count}
      </div>
      <div style={{ fontSize: 14, color: 'var(--rd-text-muted)', lineHeight: 1.6 }}>
        Update tab notification badges dynamically via controller.updateView(&apos;dirty-problems&apos;, &#123; badge &#125;).
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => controller.updateView('dirty-problems', { badge: count + 1 })} style={btnStyle}>
          +1 Diagnostic
        </button>
        <button type="button" onClick={() => controller.updateView('dirty-problems', { badge: count + 5 })} style={btnStyle}>
          +5 Warnings
        </button>
        <button type="button" onClick={() => controller.updateView('dirty-problems', { badge: '' })} style={btnStyle}>
          Clear Badge
        </button>
      </div>
    </div>
  );
};
