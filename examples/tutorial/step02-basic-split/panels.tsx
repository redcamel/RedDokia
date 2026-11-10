import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const ROOT_STYLE: React.CSSProperties = {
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

const TAG_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const BOUNDS_STYLE: React.CSSProperties = {
  marginTop: 10,
  fontSize: 22,
  fontWeight: 700,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent)',
};

const ACTION_ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  gap: 8,
  flexWrap: 'wrap',
};

const BTN_STYLE: React.CSSProperties = {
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
      <div>
        <span style={TAG_STYLE}>{axisLabel} · {weightLabel}</span>
      </div>
      <div style={BOUNDS_STYLE}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
    <div style={ACTION_ROW_STYLE}>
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
