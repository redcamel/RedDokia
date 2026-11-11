import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const leftBtnPrimary: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  borderColor: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
  textAlign: 'left',
};

const leftBtn: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  textAlign: 'left',
};

/**
 * [EN] Control deck panel ('pop-control') demonstrating OS window popout and dock-back APIs.
 * [KO] OS 윈도우 팝아웃 및 재도킹 API를 시연하는 컨트롤 데크 패널('pop-control')입니다.
 */
export default function PopControlPanel({
  controller,
}: RedDokiaViewRenderProps) {
  // [EN] Query currently popped-out view IDs
  // [KO] 현재 팝아웃된 뷰 ID 목록 조회
  const popoutIds = controller.getPopoutViewIds();

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 24 · Multi-Monitor Popout Portal
      </div>
      <div className="rd-panel-body">
        Detach tabs into native OS browser windows via{' '}
        <code className="rd-panel-inline-code">window.open</code> React Portals
        without unmounting state.
      </div>
      {/*
        [EN] Pop out a single tab ('pop-monitor-a') into an OS browser window
        [KO] 단일 탭('pop-monitor-a')을 독립 OS 브라우저 창으로 팝아웃
      */}
      <button
        type="button"
        style={leftBtnPrimary}
        onClick={() =>
          controller.popoutView('pop-monitor-a', { width: 540, height: 380 })
        }
      >
        popoutView(&apos;pop-monitor-a&apos;, &#123; width: 540, height: 380 &#125;)
      </button>
      {/*
        [EN] Pop out all tabs in 'pop-side-group' into a multi-tab OS window
        [KO] 'pop-side-group'의 모든 탭을 다중 탭 OS 창으로 팝아웃
      */}
      <button
        type="button"
        style={leftBtn}
        onClick={() =>
          controller.popoutGroup('pop-side-group', { width: 620, height: 420 })
        }
      >
        popoutGroup(&apos;pop-side-group&apos;, &#123; width: 620, height: 420 &#125;)
      </button>
      {/*
        [EN] Dock 'pop-monitor-a' back from the OS window into the main workspace
        [KO] 팝아웃된 'pop-monitor-a' 뷰를 메인 워크스페이스로 다시 도킹
      */}
      <button
        type="button"
        style={leftBtn}
        onClick={() => controller.dockBackPopoutView('pop-monitor-a')}
      >
        dockBackPopoutView(&apos;pop-monitor-a&apos;)
      </button>
      <div className="rd-panel-mono-card">
        Popped-out views: [
        {popoutIds.length > 0 ? popoutIds.join(', ') : 'none'}]
      </div>
    </div>
  );
}
