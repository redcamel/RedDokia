import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const HINT_BTN_STYLE: React.CSSProperties = {
  ...panelStyles.btnMono,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  background: 'var(--rd-panel-bg)',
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
        <span style={panelStyles.badge}>QUADRANT {code}</span>
      </div>
      <div style={panelStyles.heroBounds}>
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
  return <div style={panelStyles.rootBetween}>{bottomHint ? <>{header}{cornerCue}</> : <>{cornerCue}{header}</>}</div>;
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
