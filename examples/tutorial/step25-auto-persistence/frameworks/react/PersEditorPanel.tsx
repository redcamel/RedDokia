import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Persistence guide panel ('pers-editor') demonstrating automatic `localStorage` persistence and schema versioning.
 * [KO] 자동 `localStorage` 영속화 및 스키마 버전 관리를 시연하는 가이드 패널('pers-editor')입니다.
 */
export default function PersEditorPanel({
  layoutState,
  controller,
  groupId,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 25 · Auto Persistence &amp; Schema Version
      </div>
      <div className="rd-panel-mono-card">
        Active Version: <strong>{layoutState.version ?? 'default'}</strong> ·
        Group: <strong>{groupId}</strong>
      </div>
      <div className="rd-panel-row">
        {/*
          [EN] Split current group horizontally (automatically persisted to localStorage)
          [KO] 현재 그룹을 우측으로 수평 분할 (변경 사항은 localStorage에 자동 저장됨)
        */}
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() =>
            groupId && controller.splitGroup(groupId, 'horizontal')
          }
        >
          Split Right (Persisted!)
        </button>
        {/*
          [EN] Float the Scratchpad tab into a Z-index window (also persisted)
          [KO] Scratchpad 탭을 플로팅 창으로 분리 (플로팅 위치·크기도 자동 저장됨)
        */}
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() =>
            controller.floatView('pers-notes', { width: 300, height: 200 })
          }
        >
          Float Scratchpad
        </button>
      </div>
      <div className="rd-panel-body">
        1. Resize or split panels and click{' '}
        <strong>Remount (Simulate Page Reload)</strong> —{' '}
        <code className="rd-panel-inline-code">localStorage</code> restores your
        exact layout.
        <br />
        2. Switch <code className="rd-panel-inline-code">
          storageVersion
        </code>{' '}
        between <code className="rd-panel-inline-code">v1</code> and{' '}
        <code className="rd-panel-inline-code">v2</code> — mismatched cache
        versions safely reset to{' '}
        <code className="rd-panel-inline-code">defaultLayout</code>!
      </div>
    </div>
  );
}
