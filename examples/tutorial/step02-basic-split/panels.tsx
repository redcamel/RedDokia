import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const ROOT_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 16,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 10,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const TAG_STYLE: React.CSSProperties = {
  fontSize: 11,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
};

const BTN_STYLE: React.CSSProperties = {
  padding: '5px 10px',
  borderRadius: 6,
  fontSize: 11.5,
  fontWeight: 600,
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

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
  <div style={ROOT_STYLE}>
    <div>
      <div style={TAG_STYLE}>{axisLabel} · {weightLabel}</div>
      <div style={{ marginTop: 6, fontSize: 18, fontWeight: 700, fontFamily: 'var(--rd-font-mono)' }}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <button type="button" style={BTN_STYLE} onClick={() => controller.equalizeSplit(splitId)}>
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
