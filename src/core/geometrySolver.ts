import type {
  EdgeSlot,
  GroupGeometry,
  LayoutNode,
  Rect,
  RedDokiaFloatingGroup,
  RedDokiaViewSchema,
  SashGeometry,
  SashIntersectionGeometry,
  SolvedGeometry,
  ViewGeometry
} from './types';
import {
  getEffectiveMaxSize,
  getEffectiveMinSize,
  isSubtreeCollapsed
} from './treeOps';

/**
 * Default interactive sash hit-area thickness in pixels.
 * @ko 기본 분할선(Sash) 히트 영역 두께 (px).
 */
export const SASH_THICKNESS = 4;

/**
 * Width and height of orthogonal sash intersection handles in pixels.
 * @ko 수평·수직 분할선 교차점(Corner Sash) 핸들의 가로·세로 크기 (px).
 */
export const CORNER_SASH_SIZE = 14;

/**
 * Default tab bar header height in pixels.
 * @ko 탭 바 헤더의 기본 높이 (px).
 */
export const TAB_HEADER_HEIGHT = 40;

const MAX_TREE_DEPTH = 32;
const MAX_SPLIT_CHILDREN = 32;
const SCRATCH_STRIDE = MAX_SPLIT_CHILDREN;

// Pre-allocated TypedArray scratch buffers indexed by (depth * SCRATCH_STRIDE + childIdx) to avoid per-frame GC
const _scratchCollapsedFlags = new Uint8Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchFixedFlags = new Uint8Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchAllocatedSizes = new Float64Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchMinSizes = new Float64Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchMaxSizes = new Float64Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);

/**
 * Creates a reusable `SolvedGeometry` buffer backed by prototype-free dictionary maps.
 * @ko 프로토타입 없는 맵 기반의 재사용 가능한 `SolvedGeometry` 결과 버퍼를 생성합니다.
 *
 * @returns Empty solved geometry buffer ready for in-place reuse across resize frames.
 * @ko @returns 리사이즈 프레임 간 인플레이스 재사용이 가능한 빈 기하 결과 버퍼.
 */
export function createSolvedGeometryBuffer(): SolvedGeometry {
  return {
    nodeRects: Object.create(null),
    groupRects: Object.create(null),
    viewRects: Object.create(null),
    sashes: [],
    intersections: []
  };
}

function setOrMutateRect(
  map: Record<string, Rect>,
  id: string,
  top: number,
  left: number,
  width: number,
  height: number,
  reuseInPlace: boolean
): void {
  const existing = reuseInPlace ? map[id] : undefined;
  if (existing) {
    existing.top = top;
    existing.left = left;
    existing.width = width;
    existing.height = height;
  } else {
    map[id] = { top, left, width, height };
  }
}

/**
 * Solves pixel-exact layout geometry for all split nodes, groups, views, sashes, drawers, and floating windows.
 * @ko 모든 분할 노드, 그룹, 뷰, 새시, 드로어 및 플로팅 창의 픽셀 단위 기하 좌표를 계산합니다.
 *
 * @remarks
 * Mutates `targetBuffer` in place when provided and writes intermediate child ratios into static TypedArray scratch buffers to prevent per-frame heap allocations on 120fps resize hot paths.
 * @ko @remarks
 * `targetBuffer`가 전달되면 결과를 인플레이스로 갱신하며, 120fps 리사이즈 구간에서 정적 TypedArray 스크래치 버퍼를 재사용하여 매 프레임 힙 할당과 GC 끊김을 차단합니다.
 *
 * @param rootNode - Normalized root layout node, or `null`.
 * @ko @param rootNode - 정규화된 루트 레이아웃 노드 또는 `null`.
 * @param containerRect - Bounding pixel rectangle of the workbench container.
 * @ko @param containerRect - 워크벤치 컨테이너의 픽셀 경계 사각형.
 * @param targetBuffer - Optional reusable geometry buffer mutated in place.
 * @ko @param targetBuffer - 인플레이스로 재사용할 선택적 기하 결과 버퍼.
 * @param maximizedGroupId - Optional ID of a currently maximized docked group.
 * @ko @param maximizedGroupId - 현재 최대화된 도킹 그룹의 ID.
 * @param islandGap - Visual gap in pixels between island groups (`0` for flush borders).
 * @ko @param islandGap - 아일랜드 그룹 간 시각적 간격 (px, 밀착 경계일 경우 `0`).
 * @param floatingGroups - Optional list of floating window groups to project into `viewRects`.
 * @ko @param floatingGroups - `viewRects`에 투영할 플로팅 창 그룹 목록.
 * @param edgeDrawerSlots - Optional map indicating which edge slots behave as overlay drawers.
 * @ko @param edgeDrawerSlots - 오버레이 드로어로 동작하는 가장자리 슬롯 표시 맵.
 * @param viewsMap - Optional view specification map used to enforce active view min/max constraints.
 * @ko @param viewsMap - 활성 뷰의 최소/최대 크기 제약을 반영하기 위한 뷰 명세 맵.
 * @returns Solved pixel geometry snapshot (`targetBuffer` when supplied).
 * @ko @returns 계산된 픽셀 기하 좌표 결과 (`targetBuffer` 제공 시 동일 참조 반환).
 */
export function solveLayoutGeometry(
  rootNode: LayoutNode | null | undefined,
  containerRect: Rect,
  targetBuffer?: SolvedGeometry,
  maximizedGroupId?: string | null,
  islandGap = 0,
  floatingGroups?: RedDokiaFloatingGroup[],
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>,
  viewsMap?: Record<string, RedDokiaViewSchema>
): SolvedGeometry {
  const reuseInPlace = Boolean(targetBuffer);
  const out: SolvedGeometry = targetBuffer || {
    nodeRects: {},
    groupRects: {},
    viewRects: {},
    sashes: [],
    intersections: []
  };

  const nodeRects = out.nodeRects;
  const groupRects = out.groupRects;
  const viewRects = out.viewRects;
  const sashes = out.sashes;
  const intersections = out.intersections;

  // Reset view visibility and group/node rects in place (without deleting or reallocating existing GroupGeometry/Rect objects)
  // so that pruned groups are marked collapsed=true and zero-sized while active groups preserve their object identity for 120fps GC-free reuse.
  if (reuseInPlace) {
    for (const viewId in viewRects) {
      viewRects[viewId].visible = false;
      viewRects[viewId].floating = false;
      viewRects[viewId].drawer = false;
      viewRects[viewId].zOrder = 0;
    }
    for (const groupId in groupRects) {
      const g = groupRects[groupId];
      g.collapsed = true;
      g.drawer = false;
      g.top = 0;
      g.left = 0;
      g.width = 0;
      g.height = 0;
    }
    for (const nodeId in nodeRects) {
      const n = nodeRects[nodeId];
      n.top = 0;
      n.left = 0;
      n.width = 0;
      n.height = 0;
    }
  }

  let sashCount = 0;
  const gapInset = islandGap > 0 ? Math.max(1, Math.round(islandGap * 0.5)) : 0;

  function projectFloatingGroups(): void {

    if (!floatingGroups || floatingGroups.length === 0) return;
    for (let i = 0; i < floatingGroups.length; i++) {
      const fg = floatingGroups[i];
      if (!fg.activeViewId) continue;
      const isMaximized = Boolean(fg.maximized);
      const isRolledUp = Boolean(fg.collapsed && !isMaximized);
      const effTop = isMaximized ? containerRect.top : fg.top;
      const effLeft = isMaximized ? containerRect.left : fg.left;
      const effWidth = isMaximized ? containerRect.width : fg.width;
      const effHeight = isMaximized ? containerRect.height : fg.height;

      const vTop = effTop + TAB_HEADER_HEIGHT;
      const vLeft = effLeft + 1;
      const vWidth = !isRolledUp && effWidth > 2 ? effWidth - 2 : 0;
      const vHeight =
        !isRolledUp && effHeight > TAB_HEADER_HEIGHT + 1
          ? effHeight - TAB_HEADER_HEIGHT - 1
          : 0;
      const isVisible = !isRolledUp && vWidth > 0 && vHeight > 0;

      const existingView = reuseInPlace ? viewRects[fg.activeViewId] : undefined;
      if (existingView) {
        existingView.top = vTop;
        existingView.left = vLeft;
        existingView.width = vWidth;
        existingView.height = vHeight;
        existingView.groupId = fg.id;
        existingView.visible = isVisible;
        existingView.floating = true;
        existingView.drawer = false;
        existingView.zOrder = fg.zOrder || i + 1;
      } else {
        viewRects[fg.activeViewId] = {
          top: vTop,
          left: vLeft,
          width: vWidth,
          height: vHeight,
          groupId: fg.id,
          visible: isVisible,
          floating: true,
          drawer: false,
          zOrder: fg.zOrder || i + 1
        };
      }
    }
  }

  function hasGroupInTree(node: LayoutNode, targetId: string): boolean {
    if (node.type === 'group') {
      return node.id === targetId;
    }
    for (let i = 0; i < node.children.length; i++) {
      if (hasGroupInTree(node.children[i], targetId)) return true;
    }
    return false;
  }

  // Fast-path maximized group projection: expand target group to container bounds and suppress grid sashes
  if (maximizedGroupId && rootNode && hasGroupInTree(rootNode, maximizedGroupId)) {
    function traverseMaximized(node: LayoutNode): void {
      if (node.type === 'group') {
        const isMaxTarget = node.id === maximizedGroupId;
        const gTop = isMaxTarget ? containerRect.top : 0;
        const gLeft = isMaxTarget ? containerRect.left : 0;
        const gWidth = isMaxTarget ? containerRect.width : 0;
        const gHeight = isMaxTarget ? containerRect.height : 0;
        const isCollapsed = !isMaxTarget;

        setOrMutateRect(nodeRects, node.id, gTop, gLeft, gWidth, gHeight, reuseInPlace);

        const existingGroup = reuseInPlace ? groupRects[node.id] : undefined;
        if (existingGroup) {
          existingGroup.top = gTop;
          existingGroup.left = gLeft;
          existingGroup.width = gWidth;
          existingGroup.height = gHeight;
          existingGroup.collapsed = isCollapsed;
          existingGroup.drawer = false;
          existingGroup.node = node;
        } else {
          groupRects[node.id] = {
            top: gTop,
            left: gLeft,
            width: gWidth,
            height: gHeight,
            collapsed: isCollapsed,
            drawer: false,
            node
          };
        }

        if (isMaxTarget && node.activeViewId) {
          const headerH = node.showHeader === false ? 0 : TAB_HEADER_HEIGHT;
          const vTop = gTop + headerH;
          const vLeft = gLeft;
          const vWidth = gWidth > 0 ? gWidth : 0;
          const vHeight = gHeight > headerH ? gHeight - headerH : 0;
          const existingView = reuseInPlace ? viewRects[node.activeViewId] : undefined;
          if (existingView) {
            existingView.top = vTop;
            existingView.left = vLeft;
            existingView.width = vWidth;
            existingView.height = vHeight;
            existingView.groupId = node.id;
            existingView.visible = true;
            existingView.floating = false;
            existingView.drawer = false;
            existingView.zOrder = 0;
          } else {
            viewRects[node.activeViewId] = {
              top: vTop,
              left: vLeft,
              width: vWidth,
              height: vHeight,
              groupId: node.id,
              visible: true,
              floating: false,
              drawer: false,
              zOrder: 0
            };
          }
        }
        return;
      }

      setOrMutateRect(
        nodeRects,
        node.id,
        containerRect.top,
        containerRect.left,
        containerRect.width,
        containerRect.height,
        reuseInPlace
      );
      for (let i = 0; i < node.children.length; i++) {
        traverseMaximized(node.children[i]);
      }
    }

    traverseMaximized(rootNode);
    if (sashes.length > 0) sashes.length = 0;
    if (intersections.length > 0) intersections.length = 0;
    projectFloatingGroups();
    return out;
  }

  function traverse(
    node: LayoutNode | null | undefined,
    top: number,
    left: number,
    width: number,
    height: number,
    depth: number
  ): void {
    if (!node) return;

    setOrMutateRect(nodeRects, node.id, top, left, width, height, reuseInPlace);

    if (node.type === 'group') {
      const isProtectedContents = Boolean(node.isContentsRootGroup);
      const isDrawerSlot = Boolean(node.edgeSlot && edgeDrawerSlots?.[node.edgeSlot]);
      const isCollapsed =
        !isProtectedContents &&
        (isDrawerSlot ||
          Boolean(node.collapsed) ||
          Boolean(node.edgeSlot && node.views.length === 0) ||
          width <= 1 ||
          height <= 1);

      const gTop = !isCollapsed && gapInset > 0 ? top + gapInset : top;
      const gLeft = !isCollapsed && gapInset > 0 ? left + gapInset : left;
      const gWidth =
        !isCollapsed && gapInset > 0 ? Math.max(0, width - gapInset * 2) : width;
      const gHeight =
        !isCollapsed && gapInset > 0 ? Math.max(0, height - gapInset * 2) : height;

      const existingGroup = reuseInPlace ? groupRects[node.id] : undefined;
      if (existingGroup) {
        existingGroup.top = gTop;
        existingGroup.left = gLeft;
        existingGroup.width = gWidth;
        existingGroup.height = gHeight;
        existingGroup.collapsed = isCollapsed;
        existingGroup.drawer = false;
        existingGroup.node = node;
      } else {
        const gGeom: GroupGeometry = {
          top: gTop,
          left: gLeft,
          width: gWidth,
          height: gHeight,
          collapsed: isCollapsed,
          drawer: false,
          node
        };
        groupRects[node.id] = gGeom;
      }

      if (!isCollapsed && node.activeViewId) {
        const borderOffset = gapInset > 0 ? 1 : 0;
        const headerH = node.showHeader === false ? 0 : TAB_HEADER_HEIGHT;
        const vTop = gTop + headerH + (headerH === 0 ? borderOffset : 0);
        const vLeft = gLeft + borderOffset;
        const vWidth = gWidth > borderOffset * 2 ? gWidth - borderOffset * 2 : 0;
        const vHeight =
          gHeight > headerH + borderOffset * (headerH === 0 ? 2 : 1)
            ? gHeight - headerH - borderOffset * (headerH === 0 ? 2 : 1)
            : 0;
        const existingView = reuseInPlace ? viewRects[node.activeViewId] : undefined;
        if (existingView) {
          existingView.top = vTop;
          existingView.left = vLeft;
          existingView.width = vWidth;
          existingView.height = vHeight;
          existingView.groupId = node.id;
          existingView.visible = true;
          existingView.floating = false;
          existingView.drawer = false;
          existingView.zOrder = 0;
        } else {
          const vGeom: ViewGeometry = {
            top: vTop,
            left: vLeft,
            width: vWidth,
            height: vHeight,
            groupId: node.id,
            visible: true,
            floating: false,
            drawer: false,
            zOrder: 0
          };
          viewRects[node.activeViewId] = vGeom;
        }
      }
      return;
    }

    const children = node.children;
    const childCount = children.length;
    if (childCount === 0) return;

    const isHoriz = node.orientation === 'horizontal';
    const totalSpace = isHoriz ? width : height;
    const baseOffset = depth < MAX_TREE_DEPTH ? depth * SCRATCH_STRIDE : 0;

    let activeCount = 0;
    let rawSum = 0;
    let fixedCount = 0;
    let flexRawSum = 0;
    let lastActiveIdx = -1;

    for (let i = 0; i < childCount; i++) {
      const c = children[i];
      const slot = baseOffset + i;
      const collapsed = isSubtreeCollapsed(c, edgeDrawerSlots);
      _scratchCollapsedFlags[slot] = collapsed ? 1 : 0;
      if (!collapsed) {
        activeCount++;
        const sz = c.size || 200;
        const clamped = sz > 40 ? sz : 40;
        rawSum += clamped;
        const isFixed = Boolean(c.constraints?.fixed);
        _scratchFixedFlags[slot] = isFixed ? 1 : 0;
        if (isFixed) {
          fixedCount++;
        } else {
          flexRawSum += clamped;
        }
        lastActiveIdx = i;
      } else {
        _scratchFixedFlags[slot] = 0;
      }
    }

    if (activeCount === 0 || (node.collapsed && !node.isContentsStage)) {
      for (let i = 0; i < childCount; i++) {
        traverse(children[i], top, left, 0, 0, depth + 1);
      }
      return;
    }

    const hasMixedFixedAndFlex = fixedCount > 0 && fixedCount < activeCount;
    const safeRawSum = rawSum || 1;
    const equalShare = totalSpace / activeCount;
    let allocatedSum = 0;
    let fixedAllocatedSum = 0;

    for (let i = 0; i < childCount; i++) {
      const slot = baseOffset + i;
      if (_scratchCollapsedFlags[slot] === 1) {
        _scratchAllocatedSizes[slot] = 0;
        _scratchMinSizes[slot] = 0;
        _scratchMaxSizes[slot] = 0;
        continue;
      }
      const child = children[i];
      const rawMin = getEffectiveMinSize(
        child,
        node.orientation,
        viewsMap,
        edgeDrawerSlots
      );
      const minPx = rawMin < equalShare ? rawMin : equalShare;
      const rawMax = Math.min(
        totalSpace,
        getEffectiveMaxSize(
          child,
          node.orientation,
          viewsMap,
          edgeDrawerSlots
        )
      );
      const maxPx = rawMax > minPx ? rawMax : minPx;

      _scratchMinSizes[slot] = minPx;
      _scratchMaxSizes[slot] = maxPx;

      if (hasMixedFixedAndFlex && _scratchFixedFlags[slot] === 1) {
        const childBaseSize = child.size || 200;
        let computed = childBaseSize > 40 ? childBaseSize : 40;
        if (computed < minPx) computed = minPx;
        if (computed > maxPx) computed = maxPx;
        _scratchAllocatedSizes[slot] = computed;
        fixedAllocatedSum += computed;
        allocatedSum += computed;
      }
    }

    const remainingFlexSpace = hasMixedFixedAndFlex
      ? Math.max(0, totalSpace - fixedAllocatedSum)
      : totalSpace;
    const safeFlexRawSum = flexRawSum || 1;

    for (let i = 0; i < childCount; i++) {
      const slot = baseOffset + i;
      if (_scratchCollapsedFlags[slot] === 1) continue;
      if (hasMixedFixedAndFlex && _scratchFixedFlags[slot] === 1) continue;

      const child = children[i];
      const childBaseSize = child.size || 200;
      const clampedSize = childBaseSize > 40 ? childBaseSize : 40;
      const minPx = _scratchMinSizes[slot];
      const maxPx = _scratchMaxSizes[slot];

      let computed = hasMixedFixedAndFlex
        ? remainingFlexSpace * (clampedSize / safeFlexRawSum)
        : totalSpace * (clampedSize / safeRawSum);
      if (computed < minPx) computed = minPx;
      if (computed > maxPx) computed = maxPx;

      _scratchAllocatedSizes[slot] = computed;
      allocatedSum += computed;
    }

    // Two-pass slack redistribution reconciles clamped min/max deficits while respecting fixed-size siblings
    for (let pass = 0; pass < 2; pass++) {
      const diff = totalSpace - allocatedSum;
      if (diff > 0.5) {
        let growableSlack = 0;
        let useFlexOnly = false;
        if (hasMixedFixedAndFlex) {
          for (let i = 0; i < childCount; i++) {
            const slot = baseOffset + i;
            if (_scratchCollapsedFlags[slot] === 1 || _scratchFixedFlags[slot] === 1) continue;
            const room = _scratchMaxSizes[slot] - _scratchAllocatedSizes[slot];
            if (room > 0) growableSlack += room;
          }
          if (growableSlack > 0) useFlexOnly = true;
        }
        if (!useFlexOnly) {
          growableSlack = 0;
          for (let i = 0; i < childCount; i++) {
            const slot = baseOffset + i;
            if (_scratchCollapsedFlags[slot] === 1) continue;
            const room = _scratchMaxSizes[slot] - _scratchAllocatedSizes[slot];
            if (room > 0) growableSlack += room;
          }
        }
        if (growableSlack <= 0) break;
        const distribute = diff < growableSlack ? diff : growableSlack;
        allocatedSum = 0;
        for (let i = 0; i < childCount; i++) {
          const slot = baseOffset + i;
          if (_scratchCollapsedFlags[slot] === 1) continue;
          if (!useFlexOnly || _scratchFixedFlags[slot] === 0) {
            const room = _scratchMaxSizes[slot] - _scratchAllocatedSizes[slot];
            if (room > 0) {
              _scratchAllocatedSizes[slot] += distribute * (room / growableSlack);
            }
          }
          allocatedSum += _scratchAllocatedSizes[slot];
        }
      } else if (diff < -0.5) {
        const deficit = -diff;
        let shrinkableSlack = 0;
        let useFlexOnly = false;
        if (hasMixedFixedAndFlex) {
          for (let i = 0; i < childCount; i++) {
            const slot = baseOffset + i;
            if (_scratchCollapsedFlags[slot] === 1 || _scratchFixedFlags[slot] === 1) continue;
            const room = _scratchAllocatedSizes[slot] - _scratchMinSizes[slot];
            if (room > 0) shrinkableSlack += room;
          }
          if (shrinkableSlack > 0) useFlexOnly = true;
        }
        if (!useFlexOnly) {
          shrinkableSlack = 0;
          for (let i = 0; i < childCount; i++) {
            const slot = baseOffset + i;
            if (_scratchCollapsedFlags[slot] === 1) continue;
            const room = _scratchAllocatedSizes[slot] - _scratchMinSizes[slot];
            if (room > 0) shrinkableSlack += room;
          }
        }
        if (shrinkableSlack <= 0) break;
        const reclaim = deficit < shrinkableSlack ? deficit : shrinkableSlack;
        allocatedSum = 0;
        for (let i = 0; i < childCount; i++) {
          const slot = baseOffset + i;
          if (_scratchCollapsedFlags[slot] === 1) continue;
          if (!useFlexOnly || _scratchFixedFlags[slot] === 0) {
            const room = _scratchAllocatedSizes[slot] - _scratchMinSizes[slot];
            if (room > 0) {
              _scratchAllocatedSizes[slot] -= reclaim * (room / shrinkableSlack);
            }
          }
          allocatedSum += _scratchAllocatedSizes[slot];
        }
      } else {
        break;
      }
    }

    let roundedSum = 0;
    for (let i = 0; i < childCount; i++) {
      const slot = baseOffset + i;
      if (_scratchCollapsedFlags[slot] === 1) continue;
      const r = Math.max(0, Math.round(_scratchAllocatedSizes[slot]));
      _scratchAllocatedSizes[slot] = r;
      roundedSum += r;
    }

    // Absorb sub-pixel rounding remainder into the last eligible sibling without violating min/max bounds
    const remainder = totalSpace - roundedSum;
    if (remainder !== 0 && lastActiveIdx !== -1) {
      let targetIdx = -1;
      if (hasMixedFixedAndFlex) {
        for (let i = childCount - 1; i >= 0; i--) {
          const slot = baseOffset + i;
          if (_scratchCollapsedFlags[slot] === 1 || _scratchFixedFlags[slot] === 1) continue;
          const cur = _scratchAllocatedSizes[slot];
          if (
            (remainder > 0 && cur + remainder <= _scratchMaxSizes[slot]) ||
            (remainder < 0 && cur + remainder >= _scratchMinSizes[slot])
          ) {
            targetIdx = i;
            break;
          }
        }
      }
      if (targetIdx === -1) {
        targetIdx = lastActiveIdx;
        for (let i = childCount - 1; i >= 0; i--) {
          const slot = baseOffset + i;
          if (_scratchCollapsedFlags[slot] === 1) continue;
          const cur = _scratchAllocatedSizes[slot];
          if (
            (remainder > 0 && cur + remainder <= _scratchMaxSizes[slot]) ||
            (remainder < 0 && cur + remainder >= _scratchMinSizes[slot])
          ) {
            targetIdx = i;
            break;
          }
        }
      }
      const targetSlot = baseOffset + targetIdx;
      const adjusted = _scratchAllocatedSizes[targetSlot] + remainder;
      _scratchAllocatedSizes[targetSlot] = adjusted > 0 ? adjusted : 0;
    }

    let cursor = isHoriz ? left : top;
    const effectiveSashSize = Math.max(SASH_THICKNESS, islandGap);
    const halfSash = effectiveSashSize / 2;

    for (let i = 0; i < childCount; i++) {
      const child = children[i];
      const collapsed = _scratchCollapsedFlags[baseOffset + i] === 1;
      const span = collapsed ? 0 : _scratchAllocatedSizes[baseOffset + i];

      if (isHoriz) {
        traverse(child, top, cursor, span, height, depth + 1);
      } else {
        traverse(child, cursor, left, width, span, depth + 1);
      }

      if (!collapsed) {
        let nextVisibleIdx = -1;
        for (let j = i + 1; j < childCount; j++) {
          if (_scratchCollapsedFlags[baseOffset + j] === 0) {
            nextVisibleIdx = j;
            break;
          }
        }

        if (nextVisibleIdx !== -1) {
          const sTop = isHoriz ? top : cursor + span - halfSash;
          const sLeft = isHoriz ? cursor + span - halfSash : left;
          const sWidth = isHoriz ? effectiveSashSize : width;
          const sHeight = isHoriz ? height : effectiveSashSize;
          const sashId = `sash-${node.id}-${i}-${nextVisibleIdx}`;
          const afterId = children[nextVisibleIdx].id;

          if (reuseInPlace && sashCount < sashes.length) {
            const existingSash = sashes[sashCount];
            existingSash.id = sashId;
            existingSash.splitId = node.id;
            existingSash.orientation = node.orientation;
            existingSash.beforeId = child.id;
            existingSash.afterId = afterId;
            existingSash.rect.top = sTop;
            existingSash.rect.left = sLeft;
            existingSash.rect.width = sWidth;
            existingSash.rect.height = sHeight;
          } else {
            const newSash: SashGeometry = {
              id: sashId,
              splitId: node.id,
              orientation: node.orientation,
              beforeId: child.id,
              afterId,
              rect: { top: sTop, left: sLeft, width: sWidth, height: sHeight }
            };
            if (sashCount < sashes.length) {
              sashes[sashCount] = newSash;
            } else {
              sashes.push(newSash);
            }
          }
          sashCount++;
        }
      }

      cursor += span;
    }
  }

  traverse(
    rootNode,
    containerRect.top,
    containerRect.left,
    containerRect.width,
    containerRect.height,
    0
  );

  if (sashes.length > sashCount) {
    sashes.length = sashCount;
  }

  // Detect orthogonal sash crossings to emit 2D corner resize handles
  let intersectionCount = 0;
  const halfCorner = CORNER_SASH_SIZE * 0.5;
  const tolerance = 6;

  for (let i = 0; i < sashCount; i++) {
    const hSash = sashes[i];
    if (hSash.orientation !== 'horizontal') continue;
    const cx = hSash.rect.left + hSash.rect.width * 0.5;

    for (let j = 0; j < sashCount; j++) {
      const vSash = sashes[j];
      if (vSash.orientation !== 'vertical') continue;
      const cy = vSash.rect.top + vSash.rect.height * 0.5;

      if (
        cx >= vSash.rect.left - tolerance &&
        cx <= vSash.rect.left + vSash.rect.width + tolerance &&
        cy >= hSash.rect.top - tolerance &&
        cy <= hSash.rect.top + hSash.rect.height + tolerance
      ) {
        const cornerId = `corner-${hSash.id}-${vSash.id}`;
        const cTop = Math.round(cy - halfCorner);
        const cLeft = Math.round(cx - halfCorner);

        if (reuseInPlace && intersectionCount < intersections.length) {
          const existingCorner = intersections[intersectionCount];
          existingCorner.id = cornerId;
          existingCorner.horizSash = hSash;
          existingCorner.vertSash = vSash;
          existingCorner.rect.top = cTop;
          existingCorner.rect.left = cLeft;
          existingCorner.rect.width = CORNER_SASH_SIZE;
          existingCorner.rect.height = CORNER_SASH_SIZE;
        } else {
          const newCorner: SashIntersectionGeometry = {
            id: cornerId,
            horizSash: hSash,
            vertSash: vSash,
            rect: {
              top: cTop,
              left: cLeft,
              width: CORNER_SASH_SIZE,
              height: CORNER_SASH_SIZE
            }
          };
          if (intersectionCount < intersections.length) {
            intersections[intersectionCount] = newCorner;
          } else {
            intersections.push(newCorner);
          }
        }
        intersectionCount++;
      }
    }
  }

  if (intersections.length > intersectionCount) {
    intersections.length = intersectionCount;
  }

  // Project unpinned edge-slot groups as overlay drawers anchored to container edges
  if (rootNode && edgeDrawerSlots) {
    let leftTopNode: LayoutNode | null = null;
    let leftBottomEdgeBarNode: LayoutNode | null = null;
    let rightTopNode: LayoutNode | null = null;
    let rightBottomEdgeBarNode: LayoutNode | null = null;
    let bottomLeftEdgeBarNode: LayoutNode | null = null;
    let bottomRightEdgeBarNode: LayoutNode | null = null;

    function collectActiveDrawers(node: LayoutNode): void {
      if (node.type === 'group') {
        const slot = node.edgeSlot;
        if (slot && edgeDrawerSlots?.[slot] && !node.collapsed && node.views.length > 0) {
          if (slot === 'left-top') leftTopNode = node;
          else if (slot === 'left-bottom') leftBottomEdgeBarNode = node;
          else if (slot === 'right-top') rightTopNode = node;
          else if (slot === 'right-bottom') rightBottomEdgeBarNode = node;
          else if (slot === 'bottom-left') bottomLeftEdgeBarNode = node;
          else if (slot === 'bottom-right') bottomRightEdgeBarNode = node;
        }
        return;
      }
      for (let i = 0; i < node.children.length; i++) {
        collectActiveDrawers(node.children[i]);
      }
    }
    collectActiveDrawers(rootNode);

    const availH = Math.max(0, containerRect.height - gapInset * 2);
    const availW = Math.max(0, containerRect.width - gapInset * 2);
    const bothLeft = Boolean(leftTopNode && leftBottomEdgeBarNode);
    const bothRight = Boolean(rightTopNode && rightBottomEdgeBarNode);
    const bothBottom = Boolean(bottomLeftEdgeBarNode && bottomRightEdgeBarNode);

    function applyDrawerProjection(
      node: LayoutNode,
      dTop: number,
      dLeft: number,
      dWidth: number,
      dHeight: number
    ): void {
      if (node.type !== 'group') return;
      const existingGroup = groupRects[node.id];
      if (existingGroup) {
        existingGroup.top = dTop;
        existingGroup.left = dLeft;
        existingGroup.width = dWidth;
        existingGroup.height = dHeight;
        existingGroup.collapsed = false;
        existingGroup.drawer = true;
        existingGroup.node = node;
      } else {
        groupRects[node.id] = {
          top: dTop,
          left: dLeft,
          width: dWidth,
          height: dHeight,
          collapsed: false,
          drawer: true,
          node
        };
      }

      if (node.activeViewId) {
        const borderOffset = gapInset > 0 ? 1 : 0;
        const headerH = node.showHeader === false ? 0 : TAB_HEADER_HEIGHT;
        const vTop = dTop + headerH + (headerH === 0 ? borderOffset : 0);
        const vLeft = dLeft + borderOffset;
        const vWidth = dWidth > borderOffset * 2 ? dWidth - borderOffset * 2 : 0;
        const vHeight =
          dHeight > headerH + borderOffset * (headerH === 0 ? 2 : 1)
            ? dHeight - headerH - borderOffset * (headerH === 0 ? 2 : 1)
            : 0;
        const existingView = reuseInPlace ? viewRects[node.activeViewId] : undefined;
        if (existingView) {
          existingView.top = vTop;
          existingView.left = vLeft;
          existingView.width = vWidth;
          existingView.height = vHeight;
          existingView.groupId = node.id;
          existingView.visible = true;
          existingView.floating = false;
          existingView.drawer = true;
          existingView.zOrder = 0;
        } else {
          viewRects[node.activeViewId] = {
            top: vTop,
            left: vLeft,
            width: vWidth,
            height: vHeight,
            groupId: node.id,
            visible: true,
            floating: false,
            drawer: true,
            zOrder: 0
          };
        }
      }
    }

    if (leftTopNode || leftBottomEdgeBarNode) {
      const lt = leftTopNode as LayoutNode | null;
      const lb = leftBottomEdgeBarNode as LayoutNode | null;
      const maxW = Math.max(180, containerRect.width - 80);
      if (bothLeft && lt && lb) {
        const w1 = Math.max(180, Math.min(lt.size || lt.cachedSize || 260, maxW)) - gapInset * 2;
        const w2 = Math.max(180, Math.min(lb.size || lb.cachedSize || 260, maxW)) - gapInset * 2;
        const sharedW = Math.max(w1, w2);
        const topH = Math.max(100, Math.round(availH * 0.5) - gapInset);
        const botH = Math.max(100, availH - topH - gapInset);
        applyDrawerProjection(lt, containerRect.top + gapInset, containerRect.left + gapInset, sharedW, topH);
        applyDrawerProjection(lb, containerRect.top + gapInset + topH + gapInset, containerRect.left + gapInset, sharedW, botH);
      } else {
        const single = (lt || lb)!;
        const dW = Math.max(180, Math.min(single.size || single.cachedSize || 260, maxW)) - gapInset * 2;
        applyDrawerProjection(single, containerRect.top + gapInset, containerRect.left + gapInset, dW, availH);
      }
    }

    if (rightTopNode || rightBottomEdgeBarNode) {
      const rt = rightTopNode as LayoutNode | null;
      const rb = rightBottomEdgeBarNode as LayoutNode | null;
      const maxW = Math.max(180, containerRect.width - 80);
      if (bothRight && rt && rb) {
        const w1 = Math.max(180, Math.min(rt.size || rt.cachedSize || 280, maxW)) - gapInset * 2;
        const w2 = Math.max(180, Math.min(rb.size || rb.cachedSize || 280, maxW)) - gapInset * 2;
        const sharedW = Math.max(w1, w2);
        const dLeft = containerRect.left + containerRect.width - sharedW - gapInset;
        const topH = Math.max(100, Math.round(availH * 0.5) - gapInset);
        const botH = Math.max(100, availH - topH - gapInset);
        applyDrawerProjection(rt, containerRect.top + gapInset, dLeft, sharedW, topH);
        applyDrawerProjection(rb, containerRect.top + gapInset + topH + gapInset, dLeft, sharedW, botH);
      } else {
        const single = (rt || rb)!;
        const dW = Math.max(180, Math.min(single.size || single.cachedSize || 280, maxW)) - gapInset * 2;
        const dLeft = containerRect.left + containerRect.width - dW - gapInset;
        applyDrawerProjection(single, containerRect.top + gapInset, dLeft, dW, availH);
      }
    }

    if (bottomLeftEdgeBarNode || bottomRightEdgeBarNode) {
      const bl = bottomLeftEdgeBarNode as LayoutNode | null;
      const br = bottomRightEdgeBarNode as LayoutNode | null;
      const maxH = Math.max(140, containerRect.height - 80);
      if (bothBottom && bl && br) {
        const h1 = Math.max(140, Math.min(bl.size || bl.cachedSize || 220, maxH)) - gapInset * 2;
        const h2 = Math.max(140, Math.min(br.size || br.cachedSize || 220, maxH)) - gapInset * 2;
        const sharedH = Math.max(h1, h2);
        const dTop = containerRect.top + containerRect.height - sharedH - gapInset;
        const leftW = Math.max(120, Math.round(availW * 0.5) - gapInset);
        const rightW = Math.max(120, availW - leftW - gapInset);
        applyDrawerProjection(bl, dTop, containerRect.left + gapInset, leftW, sharedH);
        applyDrawerProjection(br, dTop, containerRect.left + gapInset + leftW + gapInset, rightW, sharedH);
      } else {
        const single = (bl || br)!;
        const dH = Math.max(140, Math.min(single.size || single.cachedSize || 220, maxH)) - gapInset * 2;
        const dTop = containerRect.top + containerRect.height - dH - gapInset;
        applyDrawerProjection(single, dTop, containerRect.left + gapInset, availW, dH);
      }
    }
  }

  projectFloatingGroups();

  return out;
}
