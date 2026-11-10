import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const QUAD_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 14,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const HINT_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '4px 8px',
  borderRadius: 6,
  fontSize: 11.5,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)',
};

const QuadCell: React.FC<
  RedDokiaViewRenderProps & { code: string; arrow: string; alignEnd?: boolean; bottomHint?: boolean }
> = ({ code, arrow, alignEnd, bottomHint, width, height, controller }) => {
  const equalizeAll = () => {
    controller.equalizeSplit('quad-root');
    controller.equalizeSplit('quad-left-col');
    controller.equalizeSplit('quad-right-col');
  };
  const header = (
    <div style={{ textAlign: alignEnd ? 'right' : 'left' }}>
      <div style={{ fontSize: 11, color: 'var(--rd-text-muted)', fontFamily: 'var(--rd-font-mono)' }}>
        QUADRANT {code}
      </div>
      <div style={{ fontSize: 17, fontWeight: 700, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent)' }}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
  );
  const cornerCue = (
    <div style={{ display: 'flex', justifyContent: alignEnd ? 'flex-end' : 'flex-start' }}>
      <button type="button" onClick={equalizeAll} style={{ ...HINT_STYLE, cursor: 'pointer' }}>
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
