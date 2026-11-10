import { resolveNextActiveViewByMru } from '../../core/treeOps';
import type {
  LayoutNode,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaPopoutWindow,
  SplitNode,
} from '../../core/types';

/**
 * Input options for magnetic floating window snapping calculation.
 *
 * @ko 플로팅 창 자석 스냅(Magnetic Snap) 좌표 계산을 위한 입력 파라미터입니다.
 */
export interface MagneticSnapInput {
  rawLeft: number;
  rawTop: number;
  width: number;
  height: number;
  containerWidth: number;
  containerHeight: number;
  otherWindows: RedDokiaFloatingGroup[];
  selfId: string;
  threshold?: number;
}

/**
 * Output of magnetic floating window snapping calculation.
 *
 * @ko 플로팅 창 자석 스냅 계산 결과(스냅 보정된 좌표 및 가이드라인 위치)입니다.
 */
export interface MagneticSnapResult {
  left: number;
  top: number;
  snapX: number | null;
  snapY: number | null;
}

/**
 * Computes magnetic edge/sibling snapping for a dragged floating window.
 * Supports both positional arguments and a single options object.
 *
 * @ko 드래그 중인 플로팅 창이 컨테이너 가장자리 및 다른 플로팅 창 테두리에 자석처럼 달라붙는 스냅 좌표와 가이드라인 위치를 계산합니다.
 */
export function computeMagneticFloatingSnap(
  inputOrRawLeft: MagneticSnapInput | number,
  rawTopArg?: number,
  widthArg?: number,
  heightArg?: number,
  containerWidthArg?: number,
  containerHeightArg?: number,
  otherWindowsArg?: RedDokiaFloatingGroup[],
  selfIdArg?: string,
  thresholdArg = 8
): MagneticSnapResult {
  const input: MagneticSnapInput =
    typeof inputOrRawLeft === 'number'
      ? {
          rawLeft: inputOrRawLeft,
          rawTop: rawTopArg ?? 0,
          width: widthArg ?? 0,
          height: heightArg ?? 0,
          containerWidth: containerWidthArg ?? 0,
          containerHeight: containerHeightArg ?? 0,
          otherWindows: otherWindowsArg ?? [],
          selfId: selfIdArg ?? '',
          threshold: thresholdArg,
        }
      : inputOrRawLeft;

  const {
    rawLeft,
    rawTop,
    width,
    height,
    containerWidth,
    containerHeight,
    otherWindows,
    selfId,
    threshold = 8,
  } = input;

  let snappedLeft = rawLeft;
  let snappedTop = rawTop;
  let snapX: number | null = null;
  let snapY: number | null = null;

  let bestDx = threshold + 1;
  let bestDy = threshold + 1;

  const trySnapX = (candidateLeft: number, guideLineX: number) => {
    const dist = Math.abs(rawLeft - candidateLeft);
    if (dist <= threshold && dist < bestDx) {
      bestDx = dist;
      snappedLeft = candidateLeft;
      snapX = guideLineX;
    }
  };

  const trySnapY = (candidateTop: number, guideLineY: number) => {
    const dist = Math.abs(rawTop - candidateTop);
    if (dist <= threshold && dist < bestDy) {
      bestDy = dist;
      snappedTop = candidateTop;
      snapY = guideLineY;
    }
  };

  if (containerWidth > 0) {
    trySnapX(0, 0);
    trySnapX(containerWidth - width, containerWidth);
  }
  if (containerHeight > 0) {
    trySnapY(0, 0);
    trySnapY(containerHeight - height, containerHeight);
  }

  for (let i = 0; i < otherWindows.length; i++) {
    const win = otherWindows[i];
    if (win.id === selfId) continue;
    const wLeft = win.left;
    const wRight = win.left + win.width;
    const wTop = win.top;
    const wBottom = win.top + win.height;

    trySnapX(wLeft, wLeft);
    trySnapX(wRight, wRight);
    trySnapX(wLeft - width, wLeft);
    trySnapX(wRight - width, wRight);

    trySnapY(wTop, wTop);
    trySnapY(wBottom, wBottom);
    trySnapY(wTop - height, wTop);
    trySnapY(wBottom - height, wBottom);
  }

  return {
    left: Math.round(snappedLeft),
    top: Math.round(snappedTop),
    snapX: snapX !== null ? Math.round(snapX) : null,
    snapY: snapY !== null ? Math.round(snapY) : null,
  };
}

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
 * Reconciles active pop-out windows against a newly applied layout state or `(rootGrid, floatingGroups)` pair so views now present in the grid or floating windows are automatically removed from pop-outs.
 *
 * @ko 새 레이아웃 상태(프리셋 전환, Undo/Redo, JSON 복원 등)에서 그리드나 플로팅 창에 배치된 뷰를 팝아웃 목록에서 자동 정리합니다.
 */
export function reconcilePopoutWindowsWithLayout(
  prev: RedDokiaPopoutWindow[],
  rootGridOrLayoutState: SplitNode | RedDokiaLayoutState,
  floatingGroupsArg?: RedDokiaFloatingGroup[],
  mruViewIds?: readonly string[]
): RedDokiaPopoutWindow[] {
  if (prev.length === 0) return prev;

  const isLayoutState = 'rootGrid' in rootGridOrLayoutState;
  const rootGrid: SplitNode = isLayoutState
    ? (rootGridOrLayoutState as RedDokiaLayoutState).rootGrid
    : (rootGridOrLayoutState as SplitNode);
  const floatingGroups: RedDokiaFloatingGroup[] = isLayoutState
    ? (rootGridOrLayoutState as RedDokiaLayoutState).floatingGroups || []
    : floatingGroupsArg || [];

  const occupiedInMain = new Set<string>();

  for (let i = 0; i < prev.length; i++) {
    const p = prev[i];
    const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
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
