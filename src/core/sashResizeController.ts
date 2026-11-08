import type {
  EdgeSlot,
  LayoutNode,
  Rect,
  RedDokiaViewSpec,
  SashGeometry,
  SplitNode
} from '../types';
import {
  getEffectiveMaxSize,
  getEffectiveMinSize,
  isSubtreeCollapsed
} from './treeOps';

/**
 * 1D Sash 및 2D Corner 교차점 리사이즈를 동시에 처리하기 위한
 * 축별(Slot 0 = X축, Slot 1 = Y축) Zero-Allocation 정적 TypedArray 스크래치 버퍼
 */
const MAX_CASCADE_CHILDREN = 32;
const TOTAL_SLOTS = 2 * MAX_CASCADE_CHILDREN;

const _sashActiveMask = new Uint8Array(TOTAL_SLOTS);
const _sashInitialPx = new Float64Array(TOTAL_SLOTS);
const _sashNextPx = new Float64Array(TOTAL_SLOTS);
const _sashMinPx = new Float64Array(TOTAL_SLOTS);
const _sashMaxPx = new Float64Array(TOTAL_SLOTS);

export interface PreparedSashAxisSession {
  targetSplit: SplitNode;
  slotOffset: number;
  childCount: number;
  beforeIdx: number;
  afterIdx: number;
  initialBeforePx: number;
  initialAfterPx: number;
  minBefore: number;
  minAfter: number;
  canSnapBefore: boolean;
  canSnapAfter: boolean;
}

function findSplitById(node: LayoutNode, splitId: string): SplitNode | null {
  if (node.type === 'split') {
    if (node.id === splitId) return node;
    for (let i = 0; i < node.children.length; i++) {
      const found = findSplitById(node.children[i], splitId);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Sash 드래그 시작(`pointerdown`) 시 대상 `SplitNode`의 초기 픽셀 상태와 최소/최대 제약을
 * 지정된 정적 슬롯(`axisSlot: 0 | 1`)에 캡처합니다.
 */
export function prepareSashAxisSession(
  workingTree: SplitNode,
  sash: SashGeometry,
  nodeRects: Record<string, Rect>,
  axisSlot: 0 | 1 = 0,
  viewsMap?: Record<string, RedDokiaViewSpec>,
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>
): PreparedSashAxisSession | null {
  const targetSplit = findSplitById(workingTree, sash.splitId);
  if (!targetSplit) return null;

  const isHoriz = sash.orientation === 'horizontal';
  const slotOffset = axisSlot * MAX_CASCADE_CHILDREN;
  const children = targetSplit.children;
  const childCount = Math.min(children.length, MAX_CASCADE_CHILDREN);

  let beforeIdx = -1;
  let afterIdx = -1;
  let flexActiveRawSum = 0;
  let flexActivePxSum = 0;

  for (let i = 0; i < childCount; i++) {
    const c = children[i];
    if (c.id === sash.beforeId) beforeIdx = i;
    else if (c.id === sash.afterId) afterIdx = i;

    const collapsed = isSubtreeCollapsed(c, edgeDrawerSlots);
    const idx = slotOffset + i;
    _sashActiveMask[idx] = collapsed ? 0 : 1;
    const rect = nodeRects[c.id];
    const px = (rect ? (isHoriz ? rect.width : rect.height) : 0) || c.size || 220;
    _sashInitialPx[idx] = collapsed ? 0 : px;
    _sashNextPx[idx] = _sashInitialPx[idx];
    _sashMinPx[idx] = getEffectiveMinSize(
      c,
      targetSplit.orientation,
      viewsMap,
      edgeDrawerSlots
    );
    _sashMaxPx[idx] = getEffectiveMaxSize(
      c,
      targetSplit.orientation,
      viewsMap,
      edgeDrawerSlots
    );

    if (!collapsed && !c.constraints?.fixed) {
      flexActiveRawSum += Math.max(1, c.size || 100);
      flexActivePxSum += px;
    }
  }

  // SPEC 51: Sash 드래그 시작 시 접혀 있는(collapsed) 형제 노드의 size/cachedSize도 동일한 픽셀 스케일로 정규화하여 Pixel-Ratio Drift 원천 차단
  const scaleFactor =
    flexActiveRawSum > 0 && flexActivePxSum > 0
      ? flexActivePxSum / flexActiveRawSum
      : 1;
  for (let i = 0; i < childCount; i++) {
    const c = children[i];
    const idx = slotOffset + i;
    if (_sashActiveMask[idx] === 1) {
      c.size = _sashInitialPx[idx];
    } else if (!c.constraints?.fixed && scaleFactor > 1.2) {
      const minPx = _sashMinPx[idx];
      const maxPx = _sashMaxPx[idx];
      const rawCollapsed = c.cachedSize || c.size || 20;
      const scaledPx = Math.max(
        minPx,
        Math.min(maxPx, Math.round(rawCollapsed * scaleFactor))
      );
      c.size = scaledPx;
      c.cachedSize = scaledPx;
    }
  }

  if (beforeIdx === -1 || afterIdx === -1) return null;

  const beforeNode = children[beforeIdx];
  const afterNode = children[afterIdx];
  const initialBeforePx = _sashInitialPx[slotOffset + beforeIdx];
  const initialAfterPx = _sashInitialPx[slotOffset + afterIdx];
  const minBefore = _sashMinPx[slotOffset + beforeIdx];
  const minAfter = _sashMinPx[slotOffset + afterIdx];

  const canSnapBefore = Boolean(
    beforeNode.constraints?.snap &&
      !(beforeNode.type === 'split' && beforeNode.isCenterStage) &&
      !(beforeNode.type === 'group' && beforeNode.isCenterRootGroup)
  );
  const canSnapAfter = Boolean(
    afterNode.constraints?.snap &&
      !(afterNode.type === 'split' && afterNode.isCenterStage) &&
      !(afterNode.type === 'group' && afterNode.isCenterRootGroup)
  );

  return {
    targetSplit,
    slotOffset,
    childCount,
    beforeIdx,
    afterIdx,
    initialBeforePx,
    initialAfterPx,
    minBefore,
    minAfter,
    canSnapBefore,
    canSnapAfter
  };
}

/**
 * 마우스 이동량(`delta`)을 지정된 축 세션에 Zero-Allocation Cascade Push 방식으로 반영합니다.
 */
export function applySashAxisDelta(
  session: PreparedSashAxisSession,
  delta: number
): void {
  const {
    targetSplit,
    slotOffset,
    childCount,
    beforeIdx,
    afterIdx,
    initialBeforePx,
    initialAfterPx,
    minBefore,
    minAfter,
    canSnapBefore,
    canSnapAfter
  } = session;

  const children = targetSplit.children;
  for (let i = 0; i < childCount; i++) {
    const idx = slotOffset + i;
    _sashNextPx[idx] = _sashInitialPx[idx];
    if (_sashActiveMask[idx] === 1) {
      children[i].collapsed = false;
    }
  }

  const beforeNode = children[beforeIdx];
  const afterNode = children[afterIdx];
  const totalPairPx = initialBeforePx + initialAfterPx;

  let totalShrinkRoomBefore = 0;
  for (let i = beforeIdx; i >= 0; i--) {
    const idx = slotOffset + i;
    if (_sashActiveMask[idx] === 0) continue;
    const room = _sashInitialPx[idx] - _sashMinPx[idx];
    if (room > 0) totalShrinkRoomBefore += room;
  }

  let totalShrinkRoomAfter = 0;
  for (let i = afterIdx; i < childCount; i++) {
    const idx = slotOffset + i;
    if (_sashActiveMask[idx] === 0) continue;
    const room = _sashInitialPx[idx] - _sashMinPx[idx];
    if (room > 0) totalShrinkRoomAfter += room;
  }

  const overPushLeft = -delta - totalShrinkRoomBefore;
  const overPushRight = delta - totalShrinkRoomAfter;

  if (delta < 0 && overPushLeft > minBefore * 0.55 && canSnapBefore) {
    beforeNode.collapsed = true;
    beforeNode.cachedSize = initialBeforePx;
    afterNode.collapsed = false;
    afterNode.size = totalPairPx;
  } else if (delta > 0 && overPushRight > minAfter * 0.55 && canSnapAfter) {
    afterNode.collapsed = true;
    afterNode.cachedSize = initialAfterPx;
    beforeNode.collapsed = false;
    beforeNode.size = totalPairPx;
  } else if (delta > 0) {
    let maxGrowBefore = 0;
    for (let i = beforeIdx; i >= 0; i--) {
      const idx = slotOffset + i;
      if (_sashActiveMask[idx] === 0) continue;
      const growRoom = _sashMaxPx[idx] - _sashInitialPx[idx];
      if (growRoom > 0) maxGrowBefore += growRoom;
    }
    let remainingShrink = delta < maxGrowBefore ? delta : maxGrowBefore;
    let totalShrunk = 0;

    for (let i = afterIdx; i < childCount && remainingShrink > 0; i++) {
      const idx = slotOffset + i;
      if (_sashActiveMask[idx] === 0) continue;
      const shrinkRoom = Math.max(0, _sashInitialPx[idx] - _sashMinPx[idx]);
      const take = remainingShrink < shrinkRoom ? remainingShrink : shrinkRoom;
      _sashNextPx[idx] = _sashInitialPx[idx] - take;
      remainingShrink -= take;
      totalShrunk += take;
    }

    let remainingGrow = totalShrunk;
    for (let i = beforeIdx; i >= 0 && remainingGrow > 0; i--) {
      const idx = slotOffset + i;
      if (_sashActiveMask[idx] === 0) continue;
      const growRoom = Math.max(0, _sashMaxPx[idx] - _sashInitialPx[idx]);
      const give = remainingGrow < growRoom ? remainingGrow : growRoom;
      _sashNextPx[idx] = _sashInitialPx[idx] + give;
      remainingGrow -= give;
    }

    for (let i = 0; i < childCount; i++) {
      const idx = slotOffset + i;
      if (_sashActiveMask[idx] === 1) {
        children[i].size = _sashNextPx[idx];
      }
    }
  } else if (delta < 0) {
    const absDelta = -delta;
    let maxGrowAfter = 0;
    for (let i = afterIdx; i < childCount; i++) {
      const idx = slotOffset + i;
      if (_sashActiveMask[idx] === 0) continue;
      const growRoom = _sashMaxPx[idx] - _sashInitialPx[idx];
      if (growRoom > 0) maxGrowAfter += growRoom;
    }
    let remainingShrink = absDelta < maxGrowAfter ? absDelta : maxGrowAfter;
    let totalShrunk = 0;

    for (let i = beforeIdx; i >= 0 && remainingShrink > 0; i--) {
      const idx = slotOffset + i;
      if (_sashActiveMask[idx] === 0) continue;
      const shrinkRoom = Math.max(0, _sashInitialPx[idx] - _sashMinPx[idx]);
      const take = remainingShrink < shrinkRoom ? remainingShrink : shrinkRoom;
      _sashNextPx[idx] = _sashInitialPx[idx] - take;
      remainingShrink -= take;
      totalShrunk += take;
    }

    let remainingGrow = totalShrunk;
    for (let i = afterIdx; i < childCount && remainingGrow > 0; i++) {
      const idx = slotOffset + i;
      if (_sashActiveMask[idx] === 0) continue;
      const growRoom = Math.max(0, _sashMaxPx[idx] - _sashInitialPx[idx]);
      const give = remainingGrow < growRoom ? remainingGrow : growRoom;
      _sashNextPx[idx] = _sashInitialPx[idx] + give;
      remainingGrow -= give;
    }

    for (let i = 0; i < childCount; i++) {
      const idx = slotOffset + i;
      if (_sashActiveMask[idx] === 1) {
        children[i].size = _sashNextPx[idx];
      }
    }
  }
}
