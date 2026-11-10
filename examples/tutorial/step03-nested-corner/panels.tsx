import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const QUAD_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const QUAD_LABEL_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--rd-text-muted)',
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const QUAD_BOUNDS_STYLE: React.CSSProperties = {
  marginTop: 8,
  fontSize: 22,
  fontWeight: 700,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent)',
};

const HINT_BTN_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)',
};

const ALIGN_LEFT_STYLE: React.CSSProperties = { textAlign: 'left' };
const ALIGN_RIGHT_STYLE: React.CSSProperties = { textAlign: 'right' };
const ROW_START_STYLE: React.CSSProperties = { display: 'flex', justifyContent: 'flex-start' };
const ROW_END_STYLE: React.CSSProperties = { display: 'flex', justifyContent: 'flex-end' };

const QuadCell: React.FC<
  RedDokiaViewRenderProps & { code: string; arrow: string; alignEnd?: boolean; bottomHint?: boolean }
> = ({ code, arrow, alignEnd, bottomHint, width, height, controller }) => {
  const equalizeAll = () => {
    controller.equalizeSplit('quad-root');
    controller.equalizeSplit('quad-left-col');
    controller.equalizeSplit('quad-right-col');
  };
  const header = (
    <div style={alignEnd ? ALIGN_RIGHT_STYLE : ALIGN_LEFT_STYLE}>
      <div>
        <span style={QUAD_LABEL_STYLE}>QUADRANT {code}</span>
      </div>
      <div style={QUAD_BOUNDS_STYLE}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
  );
  const cornerCue = (
    <div style={alignEnd ? ROW_END_STYLE : ROW_START_STYLE}>
      <button type="button" onClick={equalizeAll} style={HINT_BTN_STYLE}>
        <span>2D Center (+) {arrow}</span>
      </button>
    </div>
  );
  return <div style={QUAD_STYLE}>{bottomHint ? <>{header}{cornerCue}</> : <>{cornerCue}{header}</>}</div>;
};

export const QuadNwPanel: React.FC<RedDokiaViewRenderProps> = (p) => (
  <QuadCell {...p} code="NW" arrow="↘" alignEnd={false} bottomHint />
);
export const QuadNePanel: React.FC<RedDokiaViewRenderProps> = (p) => (
  <QuadCell {...p} code="NE" arrow="↙" alignEnd bottomHint />
);
export const QuadSwPanel: React.FC<RedDokiaViewRenderProps> = (p) => (
  <QuadCell {...p} code="SW" arrow="↗" alignEnd={false} bottomHint={false} />
);
export const QuadSePanel: React.FC<RedDokiaViewRenderProps> = (p) => (
  <QuadCell {...p} code="SE" arrow="↖" alignEnd bottomHint={false} />
);
