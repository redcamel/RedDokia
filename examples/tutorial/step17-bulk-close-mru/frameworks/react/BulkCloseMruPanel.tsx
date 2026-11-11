import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const statusPillStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)',
};

const restoreBtnStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  fontFamily: 'var(--rd-font-mono)',
  border: '1px solid var(--rd-accent)',
  color: 'var(--rd-accent)',
};

/**
 * [EN] Interactive panel demonstrating MRU tab activation history and bulk close controller methods.
 * [KO] MRU(최근 사용 순) 탭 포커스 복원 및 일괄 닫기(`closeOtherViews` 등) 컨트롤러 API를 시연하는 패널입니다.
 */
export default function BulkCloseMruPanel({
  viewId,
  viewSpec,
  groupId,
  controller,
}: RedDokiaViewRenderProps) {
  const targetGroup = groupId ?? 'mru-group';

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        {/*
          [EN] Shows whether this tab is PINNED, DIRTY (unsaved), or SAVED
          [KO] 현재 탭의 고정(PINNED), 미저장(DIRTY), 저장됨(SAVED) 상태를 표시
        */}
        <span style={statusPillStyle}>
          {viewSpec?.pinned
            ? 'PINNED'
            : viewSpec?.dirty
              ? 'DIRTY (UNSAVED)'
              : 'SAVED'}
        </span>
      </div>

      <div className="rd-panel-body">
        Switch between tabs to build MRU (Most-Recently-Used) history, then
        close the active tab or run bulk close actions below. Pinned tabs stay
        protected, and Close Saved preserves dirty tabs.
      </div>

      <div className="rd-panel-row">
        {/*
          [EN] Bulk close actions respecting `pinned` and `dirty` protection rules
          [KO] `pinned` 및 `dirty` 보호 규칙을 준수하는 일괄 탭 닫기 액션 버튼들
        */}
        <button
          type="button"
          onClick={() => controller.closeOtherViews(targetGroup, viewId)}
          className="rd-panel-btn rd-panel-btn--mono"
        >
          closeOtherViews
        </button>
        <button
          type="button"
          onClick={() => controller.closeViewsToRight(targetGroup, viewId)}
          className="rd-panel-btn rd-panel-btn--mono"
        >
          closeViewsToRight
        </button>
        <button
          type="button"
          onClick={() => controller.closeSavedViews(targetGroup)}
          className="rd-panel-btn rd-panel-btn--mono"
        >
          closeSavedViews
        </button>
        <button
          type="button"
          onClick={() => controller.closeAllViews(targetGroup)}
          className="rd-panel-btn rd-panel-btn--mono"
        >
          closeAllViews
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          style={restoreBtnStyle}
        >
          Restore All Tabs
        </button>
      </div>
    </div>
  );
}
