import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const leftAlignMonoBtn: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  textAlign: 'left',
};

/**
 * [EN] Equalize & Corner Sash panel ('rsz-a11y-bottom') providing programmatic split equalization.
 * [KO] 프로그래밍 방식의 분할 비율 균등화 버튼을 제공하는 하단 패널('rsz-a11y-bottom')입니다.
 */
export default function RszA11yBottomPanel({
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">
        2D Corner Sash &amp; Equalize
      </strong>
      {/*
        [EN] Equalize the vertical split in 'rsz-right-col' to 50:50
        [KO] 'rsz-right-col' 수직 분할 영역의 비율을 50:50으로 균등 배분
      */}
      <button
        type="button"
        style={leftAlignMonoBtn}
        onClick={() => controller.equalizeSplit('rsz-right-col')}
      >
        equalizeSplit(&apos;rsz-right-col&apos;)
      </button>
    </div>
  );
}
