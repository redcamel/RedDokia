import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const sliderLabelStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  color: 'var(--rd-text-muted)',
  cursor: 'pointer',
};

const monoReadoutStyle: React.CSSProperties = {
  fontSize: '13px',
  lineHeight: 1.6,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-main)',
};

const rangeInputStyle: React.CSSProperties = {
  width: '100%',
  cursor: 'pointer',
};

/**
 * [EN] Inspector A panel with a stateful Exposure slider preserved when floating or redocking.
 * [KO] 플로팅 분리 및 재도킹 시에도 Exposure 슬라이더 상태를 유지하는 Inspector A 패널입니다.
 */
export default function FltInspectorAPanel(_props: RedDokiaViewRenderProps) {
  const [exposure, setExposure] = useState(1.2);
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Inspector A · PostFX</strong>
      <label style={sliderLabelStyle}>
        <span className="rd-panel-row-between">
          <span>Exposure</span>
          <strong style={monoReadoutStyle}>{exposure.toFixed(1)}</strong>
        </span>
        <input
          type="range"
          min={0}
          max={3}
          step={0.1}
          value={exposure}
          onChange={(e) => setExposure(Number(e.target.value))}
          style={rangeInputStyle}
        />
      </label>
    </div>
  );
}
