import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const paramsPreStyle: React.CSSProperties = {
  padding: '12px 14px',
  borderRadius: '8px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '12px',
  lineHeight: 1.6,
  margin: 0,
  overflow: 'auto',
};

/**
 * [EN] Parameterized entity detail panel reading `params.entityName` and `params.hp` injected via `openView()`.
 * [KO] `openView()` 호출 시 주입된 `params.entityName`과 `params.hp`를 읽어 표시하는 엔티티 상세 패널입니다.
 */
export default function EntityDetailPanel({
  viewId,
  viewSpec,
  params,
  controller,
}: RedDokiaViewRenderProps) {
  const entityName = String(params?.entityName ?? 'UnknownEntity');
  const hp = Number(params?.hp ?? 100);

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <div className="rd-panel-row">
          <strong className="rd-panel-subheading">
            {viewSpec?.title ?? viewId}
          </strong>
          <span className="rd-panel-badge">{viewId}</span>
        </div>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.setViewDirty(viewId, !viewSpec?.dirty)}
        >
          Dirty: {viewSpec?.dirty ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="rd-panel-mono-card">
        entityName: <strong>{entityName}</strong> · HP: <strong>{hp}</strong>
      </div>

      <pre style={paramsPreStyle}>{JSON.stringify(params ?? {}, null, 2)}</pre>
    </div>
  );
}
