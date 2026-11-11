import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const paramsPreStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  margin: 0,
  overflow: 'auto',
};

/**
 * [EN] Template panel rendering its instance `viewId`, `params` payload, and dirty state toggle.
 * [KO] 동적으로 생성된 각 탭 인스턴스의 `viewId`, 주입된 `params` 페이로드 및 `dirty` 토글을 렌더링하는 템플릿 패널입니다.
 */
export default function DynTemplatePanel({
  viewId,
  viewSpec,
  params,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <div className="rd-panel-row">
          <strong className="rd-panel-subheading">
            {viewSpec?.title ?? viewId}
          </strong>
          <span className="rd-panel-badge">{viewId}</span>
        </div>
        {/*
          [EN] Toggle the unsaved (`dirty`) indicator on this specific tab instance
          [KO] 현재 탭 인스턴스의 미저장(`dirty`) 표시 상태 토글
        */}
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.setViewDirty(viewId, !viewSpec?.dirty)}
        >
          Toggle Dirty ({viewSpec?.dirty ? 'ON' : 'OFF'})
        </button>
      </div>
      <pre style={paramsPreStyle}>{JSON.stringify(params ?? {}, null, 2)}</pre>
    </div>
  );
}
