import type {
  EdgeSlot,
  LayoutNode,
  Rect,
  RedDokiaViewSchema,
  SashGeometry,
  SplitNode
} from './types';
import {
  getEffectiveMaxSize,
  getEffectiveMinSize,
  isSubtreeCollapsed
} from './treeOps';

const MAX_CASCADE_CHILDREN = 32;
const TOTAL_SLOTS = 2 * MAX_CASCADE_CHILDREN;

// Static TypedArray scratch slots (2 axes x 32 children) for zero-allocation 120fps sash dragging
const _sashActiveMask = new Uint8Array(TOTAL_SLOTS);
const _sashInitialPx = new Float64Array(TOTAL_SLOTS);
const _sashNextPx = new Float64Array(TOTAL_SLOTS);
const _sashMinPx = new Float64Array(TOTAL_SLOTS);
const _sashMaxPx = new Float64Array(TOTAL_SLOTS);

/**
 * Precomputed per-axis sash drag session state backed by static TypedArray scratch slots.
 * @ko 정적 TypedArray 스크래치 슬롯을 기반으로 사전 계산된 단일 축 새시(Sash) 드래그 세션 상태입니다.
 */
export interface PreparedSashAxisSession {
  /**
   * Mutable split node being resized in the working tree.
   * @ko 작업 트리 내에서 크기가 조정되는 대상 분할 노드.
   */
  targetSplit: SplitNode;
  /**
   * Base index offset into the module's static TypedArray scratch buffers (`0` or `32`).
   * @ko 정적 TypedArray 스크래치 버퍼 내 기준 인덱스 오프셋 (`0` 또는 `32`).
   */
  slotOffset: number;
  /**
   * Clamped number of child nodes participating in cascading resize.
   * @ko 연쇄 리사이즈에 참여하는 자식 노드의 개수.
   */
  childCount: number;
  /**
   * Index of the visible child immediately preceding the sash.
   * @ko 새시 바로 앞에 위치한 활성 자식 노드의 인덱스.
   */
  beforeIdx: number;
  /**
   * Index of the visible child immediately following the sash.
   * @ko 새시 바로 뒤에 위치한 활성 자식 노드의 인덱스.
   */
  afterIdx: number;
  /**
   * Initial pixel size of the preceding child at drag start.
   * @ko 드래그 시작 시점의 앞쪽 자식 노드 초기 픽셀 크기.
   */
  initialBeforePx: number;
  /**
   * Initial pixel size of the following child at drag start.
   * @ko 드래그 시작 시점의 뒤쪽 자식 노드 초기 픽셀 크기.
   */
  initialAfterPx: number;
  /**
   * Effective minimum pixel size of the preceding child.
   * @ko 앞쪽 자식 노드의 유효 최소 픽셀 크기.
   */
  minBefore: number;
  /**
   * Effective minimum pixel size of the following child.
   * @ko 뒤쪽 자식 노드의 유효 최소 픽셀 크기.
   */
  minAfter: number;
  /**
   * Whether the preceding child allows magnetic snap-to-collapse.
   * @ko 앞쪽 자식 노드가 스냅 자동 접힘(Snap-to-collapse)을 허용하는지 여부.
   */
  canSnapBefore: boolean;
  /**
   * Whether the following child allows magnetic snap-to-collapse.
   * @ko 뒤쪽 자식 노드가 스냅 자동 접힘(Snap-to-collapse)을 허용하는지 여부.
   */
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
 * Captures initial pixel sizes and min/max constraints into static TypedArray slots at sash drag start.
 * @ko 새시 드래그 시작 시 초기 픽셀 크기와 최소/최대 제약 조건을 정적 TypedArray 슬롯에 기록합니다.
 *
 * @remarks
 * Supports dual-axis corner intersection drags without heap churn by partitioning scratch storage via `axisSlot` (`0` for horizontal, `1` for vertical).
 * @ko @remarks
 * `axisSlot`(`0` 수평, `1` 수직)으로 정적 스크래치 영역을 분리하여 교차점(Corner) 2축 동시 드래그 시에도 힙 할당 없이 동작합니다.
 *
 * @param workingTree - Cloned mutable root split tree for the active drag session.
 * @ko @param workingTree - 활성 드래그 세션 동안 변이할 복제된 루트 분할 트리.
 * @param sash - Geometry descriptor of the sash being dragged.
 * @ko @param sash - 드래그 대상 새시의 기하 메타데이터.
 * @param nodeRects - Current solved pixel rectangles keyed by node ID.
 * @ko @param nodeRects - 노드 ID를 키로 하는 현재 계산된 픽셀 사각형 맵.
 * @param axisSlot - Static scratch buffer partition index (`0` or `1`).
 * @ko @param axisSlot - 정적 스크래치 버퍼 파티션 인덱스 (`0` 또는 `1`).
 * @param viewsMap - Optional view specification map for active view min/max constraints.
 * @ko @param viewsMap - 활성 뷰의 최소/최대 제약 조건을 조회할 뷰 명세 맵.
 * @param edgeDrawerSlots - Optional map of edge slots currently rendered as overlay drawers.
 * @ko @param edgeDrawerSlots - 오버레이 드로어로 렌더링 중인 가장자리 슬롯 맵.
 * @returns Prepared axis session handle, or `null` if the split or sash neighbors cannot be resolved.
 * @ko @returns 준비된 축 드래그 세션 핸들, 또는 대상 분할 노드나 인접 자식을 찾을 수 없으면 `null`.
 */
export function prepareSashAxisSession(
  workingTree: SplitNode,
  sash: SashGeometry,
  nodeRects: Record<string, Rect>,
  axisSlot: 0 | 1 = 0,
  viewsMap?: Record<string, RedDokiaViewSchema>,
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>
): PreparedSashAxisSession | null {
  const { splitId, orientation: sashOrientation, beforeId, afterId } = sash;
  const targetSplit = findSplitById(workingTree, splitId);
  if (!targetSplit) return null;

  const isHoriz = sashOrientation === 'horizontal';
  const slotOffset = axisSlot * MAX_CASCADE_CHILDREN;
  const { children, orientation: splitOrientation } = targetSplit;
  const childCount = Math.min(children.length, MAX_CASCADE_CHILDREN);

  let beforeIdx = -1;
  let afterIdx = -1;
  let flexActiveRawSum = 0;
  let flexActivePxSum = 0;

  for (let i = 0; i < childCount; i++) {
    const c = children[i];
    const { id: childId, size: childSize, constraints } = c;
    if (childId === beforeId) beforeIdx = i;
    else if (childId === afterId) afterIdx = i;

    const collapsed = isSubtreeCollapsed(c, edgeDrawerSlots);
    const idx = slotOffset + i;
    _sashActiveMask[idx] = collapsed ? 0 : 1;
    const rect = nodeRects[childId];
    const px = (rect ? (isHoriz ? rect.width : rect.height) : 0) || childSize || 220;
    _sashInitialPx[idx] = collapsed ? 0 : px;
    _sashNextPx[idx] = _sashInitialPx[idx];
    _sashMinPx[idx] = getEffectiveMinSize(
      c,
      splitOrientation,
      viewsMap,
      edgeDrawerSlots
    );
    _sashMaxPx[idx] = getEffectiveMaxSize(
      c,
      splitOrientation,
      viewsMap,
      edgeDrawerSlots
    );

    if (!collapsed && !constraints?.fixed) {
      flexActiveRawSum += Math.max(1, childSize || 100);
      flexActivePxSum += px;
    }
  }

  // Normalize active sibling weights into concrete pixel units and rescale collapsed siblings proportionally
  const scaleFactor =
    flexActiveRawSum > 0 && flexActivePxSum > 0
      ? flexActivePxSum / flexActiveRawSum
      : 1;
  for (let i = 0; i < childCount; i++) {
    const c = children[i];
    const { cachedSize, size, constraints } = c;
    const idx = slotOffset + i;
    if (_sashActiveMask[idx] === 1) {
      c.size = _sashInitialPx[idx];
    } else if (!constraints?.fixed && scaleFactor > 1.2) {
      const minPx = _sashMinPx[idx];
      const maxPx = _sashMaxPx[idx];
      const rawCollapsed = cachedSize || size || 20;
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

  // Protect ContentsStage and ContentsRootGroup from magnetic snap-to-collapse
  const canSnapBefore = Boolean(
    beforeNode.constraints?.snap &&
      !(beforeNode.type === 'split' && beforeNode.isContentsStage) &&
      !(beforeNode.type === 'group' && beforeNode.isContentsRootGroup)
  );
  const canSnapAfter = Boolean(
    afterNode.constraints?.snap &&
      !(afterNode.type === 'split' && afterNode.isContentsStage) &&
      !(afterNode.type === 'group' && afterNode.isContentsRootGroup)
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
 * Applies a pointer drag delta in pixels to a prepared sash session with cascading sibling push and snap-to-collapse.
 * @ko 준비된 새시 세션에 픽셀 드래그 이동량을 적용하여 인접 형제 연쇄 밀어내기 및 스냅 자동 접힘을 수행합니다.
 *
 * @remarks
 * Mutates child sizes in place using static TypedArray buffers without per-frame heap allocations.
 * @ko @remarks
 * 매 프레임 힙 메모리 할당 없이 정적 TypedArray 버퍼만을 사용하여 자식 노드의 크기를 인플레이스로 갱신합니다.
 *
 * @param session - Prepared sash axis session created by `prepareSashAxisSession`.
 * @ko @param session - `prepareSashAxisSession`으로 생성된 새시 축 드래그 세션.
 * @param delta - Pointer displacement from drag start in pixels (positive moves right or down).
 * @ko @param delta - 드래그 시작점으로부터의 포인터 픽셀 이동량 (양수는 우측 또는 하단 방향).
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

  // Trigger magnetic snap-to-collapse when pointer over-push exceeds 55% of effective minSize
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
    // Cascade shrink across downstream siblings, bounded by upstream grow capacity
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
