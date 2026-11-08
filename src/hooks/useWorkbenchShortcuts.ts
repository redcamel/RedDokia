import { useEffect } from 'react';
import type { EdgeSlot, GroupNode, Rect } from '../types';

export interface UseWorkbenchShortcutsParams {
  enableShortcuts: boolean;
  groupRects: Record<string, Rect & { node: GroupNode; collapsed: boolean }>;
  activeGroupId: string;
  toggleEdgeSlot: (slot: EdgeSlot) => void;
  toggleMaximizeGroup: (groupId?: string) => void;
  openViewInDocumentGroup: (viewId: string, preferredGroupId?: string) => void;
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
 * SPEC 11, SPEC 17, SPEC 29, SPEC 48: IDE 표준 키보드 네비게이션 훅 (입력창 포커스 가드, 방향성 그룹 이동 및 레이아웃 Undo/Redo 포함)
 */
export function useWorkbenchShortcuts({
  enableShortcuts,
  groupRects,
  activeGroupId,
  toggleEdgeSlot,
  toggleMaximizeGroup,
  openViewInDocumentGroup,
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
          focusAdjacentGroup
        ) {
          const movedGroupId = focusAdjacentGroup(
            e.key === 'ArrowRight' ? 'right' : 'left'
          );
          if (movedGroupId) return;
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
        const activeG = groupRects[activeGroupId]?.node;
        if (activeG?.activeViewId) {
          closeViewById(activeG.activeViewId);
        }
      } else if (e.altKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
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
    activeGroupId,
    toggleEdgeSlot,
    toggleMaximizeGroup,
    openViewInDocumentGroup,
    closeViewById,
    floatView,
    focusAdjacentGroup,
    undoLayout,
    redoLayout,
    onToggleCommandPalette,
    onEscapeAllOverlays
  ]);
}
