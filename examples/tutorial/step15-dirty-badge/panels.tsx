import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const pillDirtyStyle: React.CSSProperties = {
  color: 'var(--rd-accent-teal)'
};

const pillSavedStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)'
};

const saveCleanBtnStyle: React.CSSProperties = {
  borderColor: 'var(--rd-border)',
  color: 'var(--rd-text-muted)'
};

export const DirtyDocPanel: React.FC<RedDokiaViewRenderProps> = ({ viewSpec, controller }) => {
  const [content, setContent] = React.useState('{\n  "msaa": 4,\n  "hdrToneMapping": "aces"\n}');
  const isDirty = Boolean(viewSpec?.dirty);

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <div className="rd-panel-row">
          <span className="rd-panel-title">AppConfig.json</span>
          <span className="rd-panel-pill" style={isDirty ? pillDirtyStyle : pillSavedStyle}>
            {isDirty ? '● Unsaved' : '✓ Saved'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => controller.setViewDirty('dirty-doc', false)}
          className={isDirty ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn'}
          style={isDirty ? undefined : saveCleanBtnStyle}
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
        className="rd-panel-textarea"
      />
    </div>
  );
};

export const DiagnosticsBadgePanel: React.FC<RedDokiaViewRenderProps> = ({ viewSpec, controller }) => {
  const count = typeof viewSpec?.badge === 'number' ? viewSpec.badge : Number(viewSpec?.badge || 0);
  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title">Live Tab Badge Count: {count}</div>
      <div className="rd-panel-body">
        Update tab notification badges dynamically via controller.updateView(&apos;dirty-problems&apos;, &#123; badge &#125;).
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          onClick={() => controller.updateView('dirty-problems', { badge: count + 1 })}
          className="rd-panel-btn"
        >
          +1 Diagnostic
        </button>
        <button
          type="button"
          onClick={() => controller.updateView('dirty-problems', { badge: count + 5 })}
          className="rd-panel-btn"
        >
          +5 Warnings
        </button>
        <button
          type="button"
          onClick={() => controller.updateView('dirty-problems', { badge: '' })}
          className="rd-panel-btn"
        >
          Clear Badge
        </button>
      </div>
    </div>
  );
};
