import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const stackCardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
};

const monoReadoutStyle: React.CSSProperties = {
  fontSize: '13px',
  lineHeight: 1.6,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-main)',
};

/**
 * [EN] Control deck panel that detaches views/groups into floating windows and controls roll-up, maximize, and redocking.
 * [KO] 단일 탭(`floatView`) 및 전체 그룹(`floatGroup`) 플로팅 분리와 접기(Roll-up), 최대화, 재도킹을 제어하는 패널입니다.
 */
export default function FltWorkspacePanel({
  controller,
  layoutState,
}: RedDokiaViewRenderProps) {
  const floatingGroups = layoutState.floatingGroups ?? [];

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 23 · Floating Windows
      </div>
      <div className="rd-panel-row">
        {/*
          [EN] Detach a single tab or an entire dock group into a floating window
          [KO] 단일 탭 또는 도킹 그룹 전체를 플로팅 윈도우로 분리
        */}
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--primary"
          onClick={() =>
            controller.floatView('flt-inspector-a', {
              left: 60,
              top: 50,
              width: 320,
              height: 220,
            })
          }
        >
          floatView(&apos;flt-inspector-a&apos;)
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() =>
            controller.floatGroup('flt-tool-dock', {
              left: 90,
              top: 70,
              width: 360,
              height: 240,
            })
          }
        >
          floatGroup(&apos;flt-tool-dock&apos;)
        </button>
      </div>

      {floatingGroups.length > 0 ? (
        floatingGroups.map((fg) => (
          <div key={fg.id} style={stackCardStyle}>
            <div style={monoReadoutStyle}>
              {fg.id} · views: [{fg.views.join(', ')}] · {Math.round(fg.width)}×
              {Math.round(fg.height)} px
            </div>
            <div className="rd-panel-row">
              <button
                type="button"
                className="rd-panel-btn"
                onClick={() => controller.toggleFloatingCollapse(fg.id)}
              >
                {fg.collapsed ? 'Expand' : 'Roll-up'}
              </button>
              <button
                type="button"
                className="rd-panel-btn"
                onClick={() => controller.toggleFloatingMaximize(fg.id)}
              >
                {fg.maximized ? 'Restore' : 'Maximize'}
              </button>
              <button
                type="button"
                className="rd-panel-btn"
                onClick={() => controller.redockFloatingGroup(fg.id)}
              >
                Redock to Grid
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="rd-panel-body">
          No active floating windows. Click a button above or hold Alt while
          dragging a tab!
        </div>
      )}
    </div>
  );
}
