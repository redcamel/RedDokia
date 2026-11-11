import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const mutedMonoCardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-muted)',
};

const mainTextStyle: React.CSSProperties = {
  color: 'var(--rd-text-main)',
};

/**
 * [EN] Inspector B panel displaying live viewport dimensions in docked or floating mode.
 * [KO] 도킹 또는 플로팅 상태에서 실시간 뷰포트 크기를 표시하는 Inspector B 패널입니다.
 */
export default function FltInspectorBPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Inspector B · Telemetry</strong>
      <div style={mutedMonoCardStyle}>
        Viewport:{' '}
        <strong style={mainTextStyle}>
          {Math.round(width)} × {Math.round(height)} px
        </strong>
      </div>
    </div>
  );
}
