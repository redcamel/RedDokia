import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step18LayoutSchema } from './layoutSchema';
import { step18ViewsSchema } from './viewsSchema';

const DOT_BASE_STYLE: React.CSSProperties = {
  width: 8,
  height: 8,
  borderRadius: '50%',
  flexShrink: 0,
};

const DOT_CRITICAL_STYLE: React.CSSProperties = {
  ...DOT_BASE_STYLE,
  background: 'var(--rd-color-danger, #fb7185)',
};

const DOT_WARNING_STYLE: React.CSSProperties = {
  ...DOT_BASE_STYLE,
  background: 'var(--rd-color-warning, #fbbf24)',
};

const DOT_SUCCESS_STYLE: React.CSSProperties = {
  ...DOT_BASE_STYLE,
  background: 'var(--rd-color-success, #34d399)',
};

const LATENCY_BADGE_STYLE: React.CSSProperties = {
  padding: '1px 6px',
  borderRadius: 5,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-muted)',
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  fontSize: 12,
  fontWeight: 600,
  lineHeight: 1.3,
};

const ACTIVE_BAR_STYLE: React.CSSProperties = {
  position: 'absolute',
  left: 8,
  right: 8,
  bottom: 0,
  height: 2,
  borderRadius: 2,
  background: 'linear-gradient(90deg, var(--rd-accent), var(--rd-accent-teal))',
  pointerEvents: 'none',
};

function getStatusDotStyle(status?: string): React.CSSProperties {
  if (status === 'critical') return DOT_CRITICAL_STYLE;
  if (status === 'warning') return DOT_WARNING_STYLE;
  return DOT_SUCCESS_STYLE;
}

export function Step18CustomTabExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step18ViewsSchema}
      defaultLayout={step18LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      renderTab={({ viewSpec, isActive, defaultTab }) => {
        const status = viewSpec?.params?.status as string | undefined;
        const latency = viewSpec?.params?.latency as string | undefined;

        return (
          <>
            <span style={getStatusDotStyle(status)} />
            {defaultTab}
            {latency && <span style={LATENCY_BADGE_STYLE}>{latency}</span>}
            {isActive && <span style={ACTIVE_BAR_STYLE} />}
          </>
        );
      }}
      {...props}
    />
  );
}

export default Step18CustomTabExample;
