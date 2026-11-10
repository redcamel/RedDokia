import React, { useEffect } from 'react';
import type {
  EdgeSlot,
  GroupNode,
  Rect,
  RedDokiaFloatingGroup
} from '../../core/types';

/**
 * Parameters for the {@link useWorkbenchShortcuts} hook.
 * @ko {@link useWorkbenchShortcuts} 훅에 전달되는 파라미터 인터페이스입니다.
 */
export interface UseWorkbenchShortcutsParams {
  enableShortcuts: boolean;
  groupRects: Record<string, Rect & { node: GroupNode; collapsed: boolean }>;
  floatingGroups?: readonly RedDokiaFloatingGroup[];
  activeGroupId: string;
  /**
   * Optional root container ref used to ignore key events originating from nested child workbench instances.
   * @ko 중첩된 하위 워크벤치 인스턴스에서 발생한 키 이벤트를 무시하기 위해 사용하는 루트 컨테이너 ref입니다.
   */
  workbenchContainerRef?: React.RefObject<HTMLElement | null>;
  toggleEdgeSlot: (slot: EdgeSlot) => void;
  toggleMaximizeGroup: (groupId?: string) => void;
  openViewInDocumentGroup: (viewId: string, preferredGroupId?: string) => void;
  onActivateFloatingTab?: (floatingId: string, viewId: string) => void;
  closeViewById: (viewId: string) => void;
  floatView: (viewId: string) => void;
  focusAdjacentGroup?: (
    direction: 'left' | 'right' | 'up' | 'down'
  ) => string | null;
  undoLayout?: () => boolean;
  redoLayout?: () => boolean;
  onToggleCommandPalette: () => void;
  onEscapeAllOverlays: () => void;
}

/**
 * Registers global keyboard shortcuts for command palette access, spatial group navigation, tab cycling, sidebar toggling, and layout undo/redo.
 * @ko 커맨드 팔레트 호출, 인접 그룹 포커스 이동, 탭 순환, 사이드바 토글 및 레이아웃 실행 취소·다시 실행을 위한 전역 단축키를 등록하는 훅입니다.
 *
 * @remarks
 * Suppresses non-modal layout shortcuts while focus is inside editable form controls (`INPUT`, `TEXTAREA`, `contentEditable`) and isolates nested `.reddokia-root` instances.
 * @ko @remarks
 * 입력 폼 요소(`INPUT`, `TEXTAREA`, `contentEditable`)에 포커스가 있을 때는 일반 레이아웃 단축키 동작을 억제하며, 중첩된 `.reddokia-root` 인스턴스 간 이벤트 간섭을 차단합니다.
 *
 * @param params - Shortcut enablement flag, active layout state, and command callbacks.
 * @ko @param params - 단축키 활성화 여부, 현재 포커스 그룹 정보 및 단축키 실행 콜백 객체입니다.
 */
export function useWorkbenchShortcuts({
  enableShortcuts,
  groupRects,
  floatingGroups,
  activeGroupId,
  workbenchContainerRef,
  toggleEdgeSlot,
  toggleMaximizeGroup,
  openViewInDocumentGroup,
  onActivateFloatingTab,
  closeViewById,
  floatView,
  focusAdjacentGroup,
  undoLayout,
  redoLayout,
  onToggleCommandPalette,
  onEscapeAllOverlays
}: UseWorkbenchShortcutsParams): void {
  useEffect(() => {
    if (!enableShortcuts) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;

      // Ignore keyboard events originating inside a nested child workbench instance.
      if (
        target &&
        typeof target.closest === 'function' &&
        workbenchContainerRef?.current
      ) {
        const closestRoot = target.closest('.reddokia-root');
        if (closestRoot && closestRoot !== workbenchContainerRef.current) {
          return;
        }
      }

      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onToggleCommandPalette();
        return;
      }
      if (e.shiftKey && e.key === 'Escape') {
        e.preventDefault();
        toggleMaximizeGroup();
        return;
      }
      if (e.key === 'Escape') {
        onEscapeAllOverlays();
        return;
      }

      if (isTyping) return;

      const activeFg = floatingGroups?.find(fg => fg.id === activeGroupId);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleEdgeSlot('left-top');
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        toggleEdgeSlot('bottom');
      } else if (
        e.altKey &&
        (e.key === 'ArrowUp' || e.key === 'ArrowDown')
      ) {
        if (focusAdjacentGroup) {
          e.preventDefault();
          focusAdjacentGroup(e.key === 'ArrowUp' ? 'up' : 'down');
        }
      } else if (
        e.altKey &&
        (e.key === ']' ||
          e.key === '[' ||
          e.key === 'ArrowRight' ||
          e.key === 'ArrowLeft')
      ) {
        e.preventDefault();
        if (
          (e.key === 'ArrowRight' || e.key === 'ArrowLeft') &&
          focusAdjacentGroup &&
          !activeFg
        ) {
          const movedGroupId = focusAdjacentGroup(
            e.key === 'ArrowRight' ? 'right' : 'left'
          );
          if (movedGroupId) return;
        }
        if (activeFg) {
          if (activeFg.views.length < 2) return;
          const curIdx = activeFg.activeViewId
            ? activeFg.views.indexOf(activeFg.activeViewId)
            : 0;
          const step = e.key === ']' || e.key === 'ArrowRight' ? 1 : -1;
          const nextIdx =
            (curIdx + step + activeFg.views.length) % activeFg.views.length;
          const nextViewId = activeFg.views[nextIdx];
          if (nextViewId) {
            if (onActivateFloatingTab) {
              onActivateFloatingTab(activeFg.id, nextViewId);
            } else {
              openViewInDocumentGroup(nextViewId, activeFg.id);
            }
          }
          return;
        }
        const activeG = groupRects[activeGroupId]?.node;
        if (!activeG || activeG.views.length < 2) return;
        const curIdx = activeG.activeViewId
          ? activeG.views.indexOf(activeG.activeViewId)
          : 0;
        const step = e.key === ']' || e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx =
          (curIdx + step + activeG.views.length) % activeG.views.length;
        const nextViewId = activeG.views[nextIdx];
        if (nextViewId) {
          openViewInDocumentGroup(nextViewId, activeG.id);
        }
      } else if (e.altKey && e.key.toLowerCase() === 'w') {
        e.preventDefault();
        if (activeFg?.activeViewId) {
          closeViewById(activeFg.activeViewId);
          return;
        }
        const activeG = groupRects[activeGroupId]?.node;
        if (activeG?.activeViewId) {
          closeViewById(activeG.activeViewId);
        }
      } else if (e.altKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (activeFg?.activeViewId) {
          floatView(activeFg.activeViewId);
          return;
        }
        const activeG = groupRects[activeGroupId]?.node;
        if (activeG?.activeViewId) {
          floatView(activeG.activeViewId);
        }
      } else if (
        e.altKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        ((e.shiftKey && e.key.toLowerCase() === 'z') ||
          (!e.shiftKey && e.key.toLowerCase() === 'y'))
      ) {
        if (redoLayout) {
          e.preventDefault();
          redoLayout();
        }
      } else if (
        e.altKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey &&
        e.key.toLowerCase() === 'z'
      ) {
        if (undoLayout) {
          e.preventDefault();
          undoLayout();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    enableShortcuts,
    groupRects,
    floatingGroups,
    activeGroupId,
    workbenchContainerRef,
    toggleEdgeSlot,
    toggleMaximizeGroup,
    openViewInDocumentGroup,
    onActivateFloatingTab,
    closeViewById,
    floatView,
    focusAdjacentGroup,
    undoLayout,
    redoLayout,
    onToggleCommandPalette,
    onEscapeAllOverlays
  ]);
}
