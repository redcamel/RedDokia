import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const disabledBtnStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
  opacity: 0.5,
  cursor: 'not-allowed',
};

/**
 * [EN] Layout Time Machine panel ('tm-main') demonstrating structural Undo/Redo (`Alt+Z` / `Alt+Shift+Z`).
 * [KO] 레이아웃 구조 변경의 실행 취소/다시 실행(`Alt+Z` / `Alt+Shift+Z`)을 시연하는 타임머신 패널('tm-main')입니다.
 */
export default function TmMainPanel({
  controller,
  groupId,
}: RedDokiaViewRenderProps) {
  // [EN] Query live undo/redo stack availability
  // [KO] 실행 취소/다시 실행 히스토리 스택 가능 여부 조회
  const canUndo = controller.canUndoLayout();
  const canRedo = controller.canRedoLayout();

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 27 · Layout Time Machine (Undo / Redo)
      </div>
      <div className="rd-panel-mono-card">
        canUndoLayout(): <strong>{String(canUndo)}</strong> · canRedoLayout():{' '}
        <strong>{String(canRedo)}</strong>
      </div>
      <div className="rd-panel-row">
        {/*
          [EN] Mutate layout tree by splitting or toggling the left sidebar
          [KO] 그룹 분할 또는 좌측 사이드바 토글로 레이아웃 히스토리 스냅샷 생성
        */}
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() =>
            groupId && controller.splitGroup(groupId, 'horizontal')
          }
        >
          splitGroup(&apos;horizontal&apos;)
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleLeftColumn()}
        >
          toggleLeftColumn()
        </button>
      </div>
      <div className="rd-panel-row">
        {/*
          [EN] Step backward and forward through layout history snapshots
          [KO] 레이아웃 히스토리 스냅샷 이전(Undo) 및 이후(Redo) 이동
        */}
        <button
          type="button"
          disabled={!canUndo}
          className="rd-panel-btn"
          style={canUndo ? undefined : disabledBtnStyle}
          onClick={() => controller.undoLayout()}
        >
          ← undoLayout() (Alt+Z)
        </button>
        <button
          type="button"
          disabled={!canRedo}
          className="rd-panel-btn"
          style={canRedo ? undefined : disabledBtnStyle}
          onClick={() => controller.redoLayout()}
        >
          redoLayout() (Alt+Shift+Z) →
        </button>
      </div>
    </div>
  );
}
