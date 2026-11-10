import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step05LayoutSchema } from './layoutSchema';
import { step05ViewsSchema } from './viewsSchema';

const EMPTY_STAGE_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 24,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 14,
  textAlign: 'center',
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
};

const EMPTY_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const EMPTY_TITLE_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
};

const EMPTY_BODY_STYLE: React.CSSProperties = {
  margin: 0,
  maxWidth: 420,
  fontSize: 14,
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
};

const INLINE_CODE_STYLE: React.CSSProperties = {
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-main)',
};

const EMPTY_ACTIONS_STYLE: React.CSSProperties = {
  display: 'flex',
  gap: 8,
  flexWrap: 'wrap',
  justifyContent: 'center',
};

const PRIMARY_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
};

const SECONDARY_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

export function Step05CenterStageExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step05ViewsSchema}
      defaultLayout={step05LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      renderEmptyCenter={({ controller }) => (
        <div style={EMPTY_STAGE_STYLE}>
          <span style={EMPTY_BADGE_STYLE}>CENTER STAGE PROTECTED</span>
          <h3 style={EMPTY_TITLE_STYLE}>No Open Documents</h3>
          <p style={EMPTY_BODY_STYLE}>
            Even with zero tabs, <code style={INLINE_CODE_STYLE}>centerStage: true</code> preserves the workspace frame.
          </p>
          <div style={EMPTY_ACTIONS_STYLE}>
            <button
              type="button"
              onClick={() => controller.openView('cs-doc-1', 'cs-main-stage')}
              style={PRIMARY_BTN_STYLE}
            >
              Reopen SceneGraph.tsx
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              style={SECONDARY_BTN_STYLE}
            >
              Reset All
            </button>
          </div>
        </div>
      )}
      {...props}
    />
  );
}

export default Step05CenterStageExample;
