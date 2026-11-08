import React, { useEffect } from 'react';
import type {
  EdgeSlot,
  GroupNode,
  Rect,
  RedDokiaFloatingGroup
} from '../types';

export interface UseWorkbenchShortcutsParams {
  enableShortcuts: boolean;
  groupRects: Record<string, Rect & { node: GroupNode; collapsed: boolean }>;
  floatingGroups?: readonly RedDokiaFloatingGroup[];
  activeGroupId: string;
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
 * SPEC 11, SPEC 17, SPEC 29, SPEC 48, SPEC 61: IDE 표준 키보드 네비게이션 훅
 * (입력창 포커스 가드, 다중 워크벤치 인스턴스 스코프 가드, 플로팅 창 단축키, 방향성 그룹 이동 및 레이아웃 Undo/Redo 포함)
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
      // SPEC 61: 다중 워크벤치 인스턴스 환경에서 다른 워크벤치 내부에 포커스가 있을 경우 단축키 간섭 차단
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
