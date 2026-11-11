import { RedDokia } from 'reddokia/react';
import { step05LayoutSchema } from '../../layoutSchema';
import { step05ViewsSchema } from './viewsSchema';
import '../../../panelStyles.css';

const EMPTY_STAGE_STYLE = {
  height: '100%',
  padding: 24,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 14,
  textAlign: 'center',
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
} as const;

/**
 * [EN] Mounts the CenterStage protection & custom `renderEmptyCenter` welcome screen demo in React.
 * [KO] React 환경에서 `centerStage: true` 영역 보존 및 `renderEmptyCenter` 커스텀 웰컴 화면을 시연합니다.
 */
export function Step05CenterStageExample() {
  return (
    <RedDokia
      views={step05ViewsSchema}
      defaultLayout={step05LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      // [EN] Custom welcome UI rendered when `centerStage` has zero open tabs
      // [KO] `centerStage` 그룹의 모든 탭이 닫혔을 때 표시할 커스텀 웰컴 화면
      renderEmptyCenter={({ controller }) => (
        <div style={EMPTY_STAGE_STYLE}>
          <span className="rd-panel-badge rd-panel-badge--teal rd-panel-pill">
            CENTER STAGE PROTECTED
          </span>
          <h3 className="rd-panel-title">No Open Documents</h3>
          <p className="rd-panel-body" style={{ maxWidth: 420 }}>
            Even with zero tabs,{' '}
            <code className="rd-panel-inline-code">centerStage: true</code>{' '}
            preserves the workspace frame.
          </p>
          <div className="rd-panel-row" style={{ justifyContent: 'center' }}>
            <button
              type="button"
              className="rd-panel-btn rd-panel-btn--primary"
              onClick={() => controller.openView('cs-doc-1', 'cs-main-stage')}
            >
              Reopen SceneGraph.tsx
            </button>
            <button
              type="button"
              className="rd-panel-btn"
              onClick={() => controller.resetLayout()}
            >
              Reset All
            </button>
          </div>
        </div>
      )}
    />
  );
}

export default Step05CenterStageExample;
