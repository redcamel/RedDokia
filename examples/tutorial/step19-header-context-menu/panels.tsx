import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const groupPillStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)'
};

const guideCardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  margin: 0,
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
  fontVariantNumeric: 'tabular-nums',
  display: 'flex',
  flexDirection: 'column',
  gap: 6
};

const strongTextStyle: React.CSSProperties = {
  color: 'var(--rd-text-main)'
};

export const HeaderContextMenuPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  groupId,
  controller
}) => {
  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <span style={groupPillStyle}>{groupId ?? 'floating'}</span>
      </div>

      <div style={guideCardStyle}>
        <div>
          1. Click <strong style={strongTextStyle}>+ New Tab</strong> in any group header (
          <code className="rd-panel-inline-code">renderGroupHeaderActions</code>).
        </div>
        <div>
          2. Right-click any tab to run <strong style={strongTextStyle}>[VERIFIED] Tag</strong> or{' '}
          <strong style={strongTextStyle}>Duplicate Right</strong> (
          <code className="rd-panel-inline-code">getTabContextMenuItems</code>).
        </div>
        <div>
          3. Click the Split icon on a single-tab group like{' '}
          <code className="rd-panel-inline-code">hcm-right</code> to trigger{' '}
          <code className="rd-panel-inline-code">onDuplicateView</code>.
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => groupId && controller.splitGroup(groupId, 'horizontal')}
          className="rd-panel-btn rd-panel-btn--mono"
        >
          Split Current Group Right
        </button>
      </div>
    </div>
  );
};
