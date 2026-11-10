import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const pillDirtyStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-accent-teal)'
};

const pillSavedStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-text-muted)'
};

const saveCleanBtnStyle: React.CSSProperties = {
  ...panelStyles.btn,
  borderColor: 'var(--rd-border)',
  color: 'var(--rd-text-muted)'
};

export const DirtyDocPanel: React.FC<RedDokiaViewRenderProps> = ({ viewSpec, controller }) => {
  const [content, setContent] = React.useState('{\n  "msaa": 4,\n  "hdrToneMapping": "aces"\n}');
  const isDirty = Boolean(viewSpec?.dirty);

  return (
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <div style={panelStyles.row}>
          <span style={panelStyles.title}>AppConfig.json</span>
          <span style={isDirty ? pillDirtyStyle : pillSavedStyle}>
            {isDirty ? '● Unsaved' : '✓ Saved'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => controller.setViewDirty('dirty-doc', false)}
          style={isDirty ? panelStyles.btnPrimary : saveCleanBtnStyle}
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
        style={panelStyles.textarea}
      />
    </div>
  );
};

export const DiagnosticsBadgePanel: React.FC<RedDokiaViewRenderProps> = ({ viewSpec, controller }) => {
  const count = typeof viewSpec?.badge === 'number' ? viewSpec.badge : Number(viewSpec?.badge || 0);
  return (
    <div style={panelStyles.root}>
      <div style={panelStyles.title}>Live Tab Badge Count: {count}</div>
      <div style={panelStyles.body}>
        Update tab notification badges dynamically via controller.updateView(&apos;dirty-problems&apos;, &#123; badge &#125;).
      </div>
      <div style={panelStyles.row}>
        <button
          type="button"
          onClick={() => controller.updateView('dirty-problems', { badge: count + 1 })}
          style={panelStyles.btn}
        >
          +1 Diagnostic
        </button>
        <button
          type="button"
          onClick={() => controller.updateView('dirty-problems', { badge: count + 5 })}
          style={panelStyles.btn}
        >
          +5 Warnings
        </button>
        <button
          type="button"
          onClick={() => controller.updateView('dirty-problems', { badge: '' })}
          style={panelStyles.btn}
        >
          Clear Badge
        </button>
      </div>
    </div>
  );
};
