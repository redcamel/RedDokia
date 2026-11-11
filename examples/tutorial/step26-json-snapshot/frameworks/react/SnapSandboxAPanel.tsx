import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const startBtnStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  alignSelf: 'flex-start',
};

/**
 * [EN] Sandbox A panel ('snap-sandbox-a') providing a quick vertical split trigger for snapshot testing.
 * [KO] 스냅샷 테스트를 위해 빠른 수직 분할 버튼을 제공하는 Sandbox A 패널('snap-sandbox-a')입니다.
 */
export default function SnapSandboxAPanel({
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Sandbox A</strong>
      {/*
        [EN] Split 'snap-right' vertically to mutate the layout tree
        [KO] 레이아웃 트리를 변경하기 위해 'snap-right' 그룹을 수직 분할
      */}
      <button
        type="button"
        style={startBtnStyle}
        onClick={() => controller.splitGroup('snap-right', 'vertical')}
      >
        Split Vertical
      </button>
    </div>
  );
}
