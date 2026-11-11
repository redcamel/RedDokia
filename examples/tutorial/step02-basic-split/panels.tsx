import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

interface SplitCardProps extends RedDokiaViewRenderProps {
  axisLabel: string;
  weightLabel: string;
  splitId: string;
  buttonLabel: string;
}

const SplitInfoCard: React.FC<SplitCardProps> = ({
  axisLabel,
  weightLabel,
  splitId,
  buttonLabel,
  width,
  height,
  controller,
}) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">{axisLabel} · {weightLabel}</span>
      </div>
      <div className="rd-panel-hero">
        {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
    <div className="rd-panel-row">
      <button type="button" className="rd-panel-btn" onClick={() => controller.equalizeSplit(splitId)}>
        {buttonLabel}
      </button>
    </div>
  </div>
);

export const SplitAlphaPanel: React.FC<RedDokiaViewRenderProps> = (props) => (
  <SplitInfoCard
    {...props}
    axisLabel="type: 'row' (Left)"
    weightLabel="weight: 45"
    splitId="basic-root"
    buttonLabel="Equalize Root Row"
  />
);

export const SplitBetaPanel: React.FC<RedDokiaViewRenderProps> = (props) => (
  <SplitInfoCard
    {...props}
    axisLabel="type: 'col' (Top)"
    weightLabel="weight: 55"
    splitId="basic-right-col"
    buttonLabel="Equalize Right Col"
  />
);

export const SplitGammaPanel: React.FC<RedDokiaViewRenderProps> = (props) => (
  <SplitInfoCard
    {...props}
    axisLabel="type: 'col' (Bottom)"
    weightLabel="weight: 45"
    splitId="basic-right-col"
    buttonLabel="Equalize Right Col"
  />
);
