import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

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
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeTeal}>{axisLabel} · {weightLabel}</span>
      </div>
      <div style={panelStyles.heroBounds}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
    <div style={panelStyles.row}>
      <button type="button" style={panelStyles.btn} onClick={() => controller.equalizeSplit(splitId)}>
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
