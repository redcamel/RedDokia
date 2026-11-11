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
 * [EN] Sandbox B panel ('snap-sandbox-b') displaying live pixel bounds.
 * [KO] 실시간 픽셀 크기를 표시하는 Sandbox B 패널('snap-sandbox-b')입니다.
 */
export default function SnapSandboxBPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Sandbox B</strong>
      <div style={mutedMonoCardStyle}>
        Bounds:{' '}
        <strong style={mainTextStyle}>
          {Math.round(width)} × {Math.round(height)} px
        </strong>
      </div>
    </div>
  );
}
