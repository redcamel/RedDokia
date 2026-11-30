import { resolveNextActiveViewByMru } from '../treeOps';
import type {
  RedDokiaLayoutNode,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaPopoutWindow,
} from '../types';

/**
 * Compacts floating window `zOrder` values into contiguous `1..N` integers, optionally promoting `bringToFrontId` to the top.
 * @ko 플로팅 창들의 `zOrder` 값을 `1..N` 연속 정수로 정규화하며, 지정된 창을 최상위로 승격합니다.
 *
 * @param groups - Floating window groups to normalize
 * @ko @param groups - 정규화할 플로팅 창 그룹 배열
 * @param bringToFrontId - Optional floating group ID to promote to highest zOrder
 * @ko @param bringToFrontId - 최상위 `zOrder`로 승격할 선택적 플로팅 그룹 ID
 * @returns Normalized floating window array
 * @ko @returns `zOrder`가 정규화된 플로팅 창 배열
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
 * @ko 특정 뷰가 메인 워크벤치로 복귀하거나 닫힐 때 팝아웃 윈도우 목록에서 해당 뷰를 제거합니다.
 *
 * @param prev - Current pop-out window descriptors
 * @ko @param prev - 현재 팝아웃 윈도우 디스크립터 배열
 * @param targetViewId - View ID to remove
 * @ko @param targetViewId - 제거할 대상 뷰 ID
 * @param mruViewIds - Optional MRU view ID list for selecting next active tab
 * @ko @param mruViewIds - 다음 활성 탭을 결정할 때 참조할 선택적 MRU 뷰 ID 목록
 * @returns Updated pop-out window descriptors
 * @ko @returns 대상 뷰가 제거된 팝아웃 윈도우 디스크립터 배열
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

/**
 * Removes a single view from all floating groups, dropping any group that becomes empty.
 * Returns the original array reference when the view is not present (zero allocation on no-op).
 *
 * @ko 모든 플로팅 그룹에서 지정한 뷰를 제거하고 빈 그룹은 정리합니다. 해당 뷰가 없으면 원본 배열 참조를 그대로 반환합니다.
 */
export function removeViewFromFloatingGroups(
  floatingGroups: RedDokiaFloatingGroup[] | undefined,
  viewId: string
): RedDokiaFloatingGroup[] {
  if (!floatingGroups || floatingGroups.length === 0) {
    return floatingGroups || [];
  }
  let changed = false;
  const next: RedDokiaFloatingGroup[] = [];
  for (let i = 0; i < floatingGroups.length; i++) {
    const fg = floatingGroups[i];
    const idx = fg.views.indexOf(viewId);
    if (idx === -1) {
      next.push(fg);
      continue;
    }
    changed = true;
    const remaining = fg.views.filter((v) => v !== viewId);
    if (remaining.length === 0) continue;
    next.push({
      ...fg,
      views: remaining,
      activeViewId:
        fg.activeViewId === viewId ? remaining[0] || null : fg.activeViewId,
    });
  }
  return changed ? next : floatingGroups;
}

function collectMainViewIds(node: RedDokiaLayoutNode, out: Set<string>): void {
  if (node.type === 'group') {
    for (let i = 0; i < node.views.length; i++) {
      out.add(node.views[i]);
    }
    return;
  }
  for (let i = 0; i < node.children.length; i++) {
    collectMainViewIds(node.children[i], out);
  }
}

/**
 * Reconciles active pop-out windows against a newly applied layout state so views now present in the grid or floating windows are automatically removed from pop-outs.
 *
 * @ko 새 레이아웃 상태(프리셋 전환, JSON 복원 등)에서 그리드나 플로팅 창에 배치된 뷰를 팝아웃 목록에서 단일 패스로 자동 정리합니다.
 */
export function reconcilePopoutWindowsWithLayout(
  prev: RedDokiaPopoutWindow[],
  layoutState: Pick<RedDokiaLayoutState, 'rootGrid' | 'floatingGroups'>,
  mruViewIds?: readonly string[]
): RedDokiaPopoutWindow[] {
  if (prev.length === 0) return prev;

  const { rootGrid, floatingGroups = [] } = layoutState;
  const mainViewIds = new Set<string>();
  collectMainViewIds(rootGrid, mainViewIds);
  for (let i = 0; i < floatingGroups.length; i++) {
    const fgViews = floatingGroups[i].views;
    for (let j = 0; j < fgViews.length; j++) {
      mainViewIds.add(fgViews[j]);
    }
  }

  let next = prev;
  for (let i = 0; i < prev.length; i++) {
    const { views, viewId } = prev[i];
    const list = views && views.length > 0 ? views : [viewId];
    for (let j = 0; j < list.length; j++) {
      const vid = list[j];
      if (mainViewIds.has(vid)) {
        next = removeViewFromPopoutWindows(next, vid, mruViewIds);
      }
    }
  }
  return next;
}
