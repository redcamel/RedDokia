import React from 'react';
import { RedDokia } from 'reddokia/react';
import { step18LayoutSchema } from '../../layoutSchema';
import { step18ViewsSchema } from './viewsSchema';

const DOT_BASE_STYLE: React.CSSProperties = {
  width: 8,
  height: 8,
  borderRadius: '50%',
  flexShrink: 0,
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
  if (status === 'critical') {
    return { ...DOT_BASE_STYLE, background: 'var(--rd-color-danger, #fb7185)' };
  }
  if (status === 'warning') {
    return {
      ...DOT_BASE_STYLE,
      background: 'var(--rd-color-warning, #fbbf24)',
    };
  }
  return { ...DOT_BASE_STYLE, background: 'var(--rd-color-success, #34d399)' };
}

/**
 * [EN] Mounts the Custom Tab Renderer (`renderTab`) workspace in React.
 * [KO] React 환경에서 커스텀 탭 렌더러(`renderTab`)가 적용된 워크스페이스를 렌더링합니다.
 */
export function Step18CustomTabExample() {
  return (
    <RedDokia
      views={step18ViewsSchema}
      defaultLayout={step18LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      // [EN] Wrap `defaultTab` with a live status dot, latency badge, and active underline
      // [KO] 기본 탭(`defaultTab`) 앞뒤로 상태 점, 지연시간 배지, 활성 하단 바를 합성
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
    />
  );
}

export default Step18CustomTabExample;
