import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const btnStyle: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 12,
  fontWeight: 600,
  cursor: 'pointer'
};

export const DirtyDocPanel: React.FC<RedDokiaViewRenderProps> = ({ viewSpec, controller }) => {
  const [content, setContent] = React.useState('{\n  "msaa": 4,\n  "hdrToneMapping": "aces"\n}');
  const isDirty = Boolean(viewSpec?.dirty);

  return (
    <div style={{ height: '100%', boxSizing: 'border-box', padding: 16, background: 'var(--rd-editor-bg)', color: 'var(--rd-text-main)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 14, fontWeight: 700 }}>AppConfig.json {isDirty ? '● (Unsaved)' : '✓ (Saved)'}</span>
        <button
          type="button"
          onClick={() => controller.setViewDirty('dirty-doc', false)}
          style={{ ...btnStyle, background: isDirty ? 'var(--rd-accent)' : 'var(--rd-group-header-bg)', color: isDirty ? '#ffffff' : 'var(--rd-text-muted)' }}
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
          minHeight: 90,
          padding: 12,
          borderRadius: 8,
          border: '1px solid var(--rd-border)',
          background: 'var(--rd-panel-bg)',
          color: 'var(--rd-text-main)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 12.5,
          resize: 'none'
        }}
      />
    </div>
  );
};

export const DiagnosticsBadgePanel: React.FC<RedDokiaViewRenderProps> = ({ viewSpec, controller }) => {
  const count = typeof viewSpec?.badge === 'number' ? viewSpec.badge : Number(viewSpec?.badge || 0);
  return (
    <div style={{ height: '100%', boxSizing: 'border-box', padding: 16, background: 'var(--rd-editor-bg)', color: 'var(--rd-text-main)', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontSize: 14, fontWeight: 700 }}>Live Tab Badge Count: {count}</div>
      <div style={{ fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
        Update tab notification badges dynamically via controller.updateView(&apos;dirty-problems&apos;, &#123; badge &#125;).
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
