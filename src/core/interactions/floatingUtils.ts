import { resolveNextActiveViewByMru } from '../treeOps';
import type {
  LayoutNode,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaPopoutWindow,
} from '../types';

/**
 * Compacts floating window `zOrder` values into contiguous `1..N` integers, optionally promoting `bringToFrontId` to the top.
 *
 * @param groups - Floating window groups to normalize
 * @param bringToFrontId - Optional floating group ID to promote to highest zOrder
 * @returns Normalized floating window array
 * @ko 플로팅 창들의 `zOrder` 값을 `1..N` 연속 정수로 정규화하며, 지정된 창을 최상위로 승격합니다.
 */
export function normalizeFloatingZOrders(
  groups: RedDokiaFloatingGroup[],
  bringToFrontId?: string
): RedDokiaFloatingGroup[] {
  if (groups.length === 0) return groups;
  const sorted = [...groups].sort((a, b) => {
    if (bringToFrontId) {
      if (a.id === bringToFrontId && b.id !== bringToFrontId) return 1;
      if (b.id === bringToFrontId && a.id !== bringToFrontId) return -1;
    }
    return (a.zOrder || 0) - (b.zOrder || 0);
  });

  let changed = false;
  const normalized = sorted.map((fg, idx) => {
    const nextZ = idx + 1;
    if (fg.zOrder !== nextZ) {
      changed = true;
      return { ...fg, zOrder: nextZ };
    }
    return fg;
  });

  if (!changed) return groups;
  const byId = new Map(normalized.map((fg) => [fg.id, fg]));
  return groups.map((fg) => byId.get(fg.id) ?? fg);
}

/**
 * Removes a single view from pop-out window records when it is recalled, docked, or closed.
 *
 * @param prev - Current pop-out window descriptors
 * @param targetViewId - View ID to remove
 * @param mruViewIds - Optional MRU view ID list for selecting next active tab
 * @returns Updated pop-out window descriptors
 * @ko 특정 뷰가 메인 워크벤치로 복귀하거나 닫힐 때 팝아웃 윈도우 목록에서 해당 뷰를 제거합니다.
 */
export function removeViewFromPopoutWindows(
  prev: RedDokiaPopoutWindow[],
  targetViewId: string,
  mruViewIds?: readonly string[]
): RedDokiaPopoutWindow[] {
  let changed = false;
  const next: RedDokiaPopoutWindow[] = [];

  for (let i = 0; i < prev.length; i++) {
    const p = prev[i];
    const viewsList = p.views && p.views.length > 0 ? p.views : [p.viewId];
    const idx = viewsList.indexOf(targetViewId);
    if (idx === -1) {
      next.push(p);
      continue;
    }
    changed = true;
    const remaining = viewsList.filter((id) => id !== targetViewId);
    if (remaining.length === 0) {
      continue;
    }
    const nextActive =
      p.viewId === targetViewId
        ? resolveNextActiveViewByMru(remaining, idx, mruViewIds) || remaining[0]
        : p.viewId;
    next.push({
      ...p,
      viewId: nextActive,
      views: remaining,
    });
  }

  return changed ? next : prev;
}

function treeContainsView(node: LayoutNode, viewId: string): boolean {
  if (node.type === 'group') {
    return node.views.includes(viewId);
  }
  for (let i = 0; i < node.children.length; i++) {
    if (treeContainsView(node.children[i], viewId)) return true;
  }
  return false;
}

/**
 * Reconciles active pop-out windows against a newly applied layout state so views now present in the grid or floating windows are automatically removed from pop-outs.
 *
 * @ko 새 레이아웃 상태(프리셋 전환, Undo/Redo, JSON 복원 등)에서 그리드나 플로팅 창에 배치된 뷰를 팝아웃 목록에서 자동 정리합니다.
 */
export function reconcilePopoutWindowsWithLayout(
  prev: RedDokiaPopoutWindow[],
  layoutState: Pick<RedDokiaLayoutState, 'rootGrid' | 'floatingGroups'>,
  mruViewIds?: readonly string[]
): RedDokiaPopoutWindow[] {
  if (prev.length === 0) return prev;

  const { rootGrid, floatingGroups = [] } = layoutState;

  const occupiedInMain = new Set<string>();

  for (let i = 0; i < prev.length; i++) {
    const { views, viewId } = prev[i];
    const list = views && views.length > 0 ? views : [viewId];
    for (let j = 0; j < list.length; j++) {
      const vid = list[j];
      if (treeContainsView(rootGrid, vid)) {
        occupiedInMain.add(vid);
        continue;
      }
      if (floatingGroups.some((fg) => fg.views.includes(vid))) {
        occupiedInMain.add(vid);
      }
    }
  }

  if (occupiedInMain.size === 0) return prev;
  let next = prev;
  for (const vid of occupiedInMain) {
    next = removeViewFromPopoutWindows(next, vid, mruViewIds);
  }
  return next;
}
