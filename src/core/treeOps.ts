import type {
  DockZone,
  EdgeGroupsScanResult,
  EdgeSlot,
  GroupGeometry,
  GroupNode,
  GroupRole,
  LayoutNode,
  LayoutOrientation,
  RedDokiaGroupSchema,
  RedDokiaLayoutNodeSchema,
  RedDokiaLayoutSchema,
  RedDokiaSplitSchema,
  RedDokiaViewSpec,
  SplitNode
} from '../types';

let _treeNodeUidCounter = 0;

function createUniqueTreeId(prefix: string): string {
  _treeNodeUidCounter = (_treeNodeUidCounter + 1) & 0x7fffffff;
  return `${prefix}-${Date.now().toString(36).slice(-4)}-${_treeNodeUidCounter.toString(36)}`;
}

/**
 * 현대적 선언형 레이아웃 스키마(`RedDokiaLayoutSchema`: `row` / `col` / `views`)를
 * 엔진 런타임 정규화 트리(`SplitNode`)로 컴파일합니다.
 *
 * @remarks
 * 사용자는 `id`, `cachedSize`, `emptyBehavior`, `isCenterRootGroup` 같은 내부 엔진 필드를
 * 작성할 필요 없이 순수 재귀 분할 구조만 선언하면 됩니다.
 */
export function compileLayoutSchema(schema: RedDokiaLayoutSchema): SplitNode {
  let splitSeq = 0;
  let groupSeq = 0;
  let assignedCenterRoot = false;

  function compileNode(
    node: RedDokiaLayoutNodeSchema,
    inCenterStage: boolean,
    isRoot: boolean
  ): LayoutNode {
    if ('children' in node && Array.isArray(node.children)) {
      const s = node as RedDokiaSplitSchema;
      const runtimeSplit = node as Partial<SplitNode>;
      splitSeq += 1;
      const orientation: LayoutOrientation =
        s.type === 'row'
          ? 'horizontal'
          : s.type === 'col'
            ? 'vertical'
            : s.orientation || 'horizontal';
      const isCenter = Boolean(s.centerStage || runtimeSplit.isCenterStage);
      const nextInCenter = inCenterStage || isCenter;
      const size = s.size ?? s.weight ?? 1000;
      const id =
        s.id ||
        (isRoot
          ? 'root-split'
          : isCenter
            ? 'split-editors'
            : `split-${splitSeq}`);

      const compiledChildren: LayoutNode[] = new Array(s.children.length);
      for (let i = 0; i < s.children.length; i++) {
        compiledChildren[i] = compileNode(s.children[i], nextInCenter, false);
      }

      return {
        id,
        type: 'split',
        orientation,
        size,
        cachedSize: runtimeSplit.cachedSize ?? size,
        collapsed: s.collapsed ?? false,
        isCenterStage: isCenter || undefined,
        constraints: runtimeSplit.constraints || {
          minSize: s.minSize ?? (isCenter ? 180 : 150),
          maxSize: s.maxSize,
          minWidth: s.minWidth,
          maxWidth: s.maxWidth,
          minHeight: s.minHeight,
          maxHeight: s.maxHeight,
          priority: isCenter ? 'high' : 'normal',
          snap: s.snap !== undefined ? s.snap : !isCenter,
          fixed: s.fixed
        },
        children: compiledChildren
      };
    }

    const g = node as RedDokiaGroupSchema & Partial<GroupNode>;
    groupSeq += 1;
    const isEdge = Boolean(g.edgeSlot);
    const isCenterRoot =
      Boolean(g.centerStage || g.isCenterRootGroup) ||
      (inCenterStage && !isEdge && !assignedCenterRoot);

    if (isCenterRoot) {
      assignedCenterRoot = true;
    }

    const size = g.size ?? g.weight ?? (isCenterRoot ? 700 : 240);
    const id =
      g.id ||
      (isCenterRoot
        ? 'group-editor-1'
        : g.edgeSlot
          ? `group-${g.edgeSlot}`
          : `group-${groupSeq}`);
    const views = Array.isArray(g.views) ? g.views.slice() : [];
    const activeViewId =
      g.activeViewId !== undefined
        ? g.activeViewId
        : g.activeView !== undefined
          ? g.activeView
          : views[0] ?? null;

    return {
      id,
      type: 'group',
      size,
      cachedSize: g.cachedSize ?? size,
      collapsed: g.collapsed ?? false,
      role: g.role ?? (isEdge ? 'tool' : 'document'),
      isCenterRootGroup: isCenterRoot || undefined,
      emptyBehavior: g.emptyBehavior ?? (isCenterRoot ? 'keep' : 'prune'),
      edgeSlot: g.edgeSlot,
      constraints: g.constraints || {
        minSize: g.minSize ?? (isCenterRoot ? 180 : 100),
        maxSize: g.maxSize,
        minWidth: g.minWidth,
        maxWidth: g.maxWidth,
        minHeight: g.minHeight,
        maxHeight: g.maxHeight,
        priority: isCenterRoot ? 'high' : isEdge ? 'fixed' : 'normal',
        snap: g.snap !== undefined ? g.snap : !isCenterRoot,
        fixed: g.fixed
      },
      views,
      activeViewId,
      showHeader: g.showHeader,
      locked: g.locked
    };
  }

  const root = compileNode(schema, false, true) as SplitNode;

  // 만약 스키마 전체에 centerStage 지정이 없었다면 첫 번째 비-edgeSlot 그룹을 보호 그룹으로 자동 지정
  if (!assignedCenterRoot) {
    function markFirstDocGroup(node: LayoutNode): boolean {
      if (node.type === 'group' && !node.edgeSlot) {
        node.isCenterRootGroup = true;
        node.emptyBehavior = 'keep';
        if (!node.id || node.id === 'group-1') node.id = 'group-editor-1';
        return true;
      }
      if (node.type === 'split') {
        for (let i = 0; i < node.children.length; i++) {
          if (markFirstDocGroup(node.children[i])) {
            if (node.children[i].type === 'group') {
              node.isCenterStage = true;
            }
            return true;
          }
        }
      }
      return false;
    }
    markFirstDocGroup(root);
  }

  return root;
}

export function cloneLayoutTree<T extends LayoutNode>(node: T): T {
  if (node.type === 'group') {
    return {
      ...node,
      constraints: node.constraints ? { ...node.constraints } : undefined,
      views: node.views.slice()
    } as T;
  }
  const clonedChildren: LayoutNode[] = new Array(node.children.length);
  for (let i = 0; i < node.children.length; i++) {
    clonedChildren[i] = cloneLayoutTree(node.children[i]);
  }
  return {
    ...node,
    constraints: node.constraints ? { ...node.constraints } : undefined,
    children: clonedChildren
  } as T;
}

export function isSubtreeCollapsed(
  node: LayoutNode | null | undefined,
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>
): boolean {
  if (!node) return true;
  if (node.type === 'split') {
    if (node.isCenterStage || node.id === 'split-editors') return false;
    if (node.collapsed) return true;
    const children = node.children;
    for (let i = 0; i < children.length; i++) {
      if (!isSubtreeCollapsed(children[i], edgeDrawerSlots)) return false;
    }
    return true;
  }
  if (node.isCenterRootGroup) return false;
  if (node.edgeSlot && edgeDrawerSlots?.[node.edgeSlot]) return true;
  if (node.collapsed) return true;
  return Boolean(node.edgeSlot && node.views.length === 0);
}

/**
 * 중첩 분할 트리의 축 방향(`horizontal` = 폭, `vertical` = 높이) Bottom-Up 유효 최소 픽셀 크기를 계산합니다 (SPEC 42, Zero-Allocation 재귀).
 */
export function getEffectiveMinSize(
  node: LayoutNode,
  parentOrientation: 'horizontal' | 'vertical',
  viewsMap?: Record<string, RedDokiaViewSpec>,
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>
): number {
  const c = node.constraints;
  let explicitMin =
    (parentOrientation === 'horizontal'
      ? c?.minWidth ?? c?.minSize
      : c?.minHeight ?? c?.minSize) || 90;

  if (node.type === 'group') {
    if (viewsMap && node.activeViewId) {
      const activeSpec = viewsMap[node.activeViewId];
      if (activeSpec) {
        const viewMin =
          parentOrientation === 'horizontal'
            ? activeSpec.minWidth
            : activeSpec.minHeight;
        if (viewMin !== undefined && viewMin > explicitMin) {
          explicitMin = viewMin;
        }
      }
    }
    return explicitMin;
  }

  const children = node.children;
  let computed = 0;
  const sameAxis = node.orientation === parentOrientation;
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    if (isSubtreeCollapsed(child, edgeDrawerSlots)) continue;
    const childMin = getEffectiveMinSize(
      child,
      parentOrientation,
      viewsMap,
      edgeDrawerSlots
    );
    if (sameAxis) {
      computed += childMin;
    } else if (childMin > computed) {
      computed = childMin;
    }
  }
  return computed > explicitMin ? computed : explicitMin;
}

/**
 * 노드 및 활성 뷰 스펙의 축 방향(`horizontal` = 폭, `vertical` = 높이) 유효 최대 픽셀 크기를 계산합니다 (SPEC 42).
 */
export function getEffectiveMaxSize(
  node: LayoutNode,
  parentOrientation: 'horizontal' | 'vertical',
  viewsMap?: Record<string, RedDokiaViewSpec>,
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>
): number {
  const c = node.constraints;
  let explicitMax =
    (parentOrientation === 'horizontal'
      ? c?.maxWidth ?? c?.maxSize
      : c?.maxHeight ?? c?.maxSize) ?? 100000;

  if (node.type === 'group' && viewsMap && node.activeViewId) {
    const activeSpec = viewsMap[node.activeViewId];
    if (activeSpec) {
      const viewMax =
        parentOrientation === 'horizontal'
          ? activeSpec.maxWidth
          : activeSpec.maxHeight;
      if (viewMax !== undefined && viewMax < explicitMax) {
        explicitMax = viewMax;
      }
    }
  }

  const minFloor = getEffectiveMinSize(
    node,
    parentOrientation,
    viewsMap,
    edgeDrawerSlots
  );
  return explicitMax < minFloor ? minFloor : explicitMax;
}

export function createFallbackCenterTree(): SplitNode {
  return {
    id: 'root-split',
    type: 'split',
    orientation: 'horizontal',
    size: 1000,
    children: [
      {
        id: 'split-center',
        type: 'split',
        orientation: 'vertical',
        size: 1000,
        constraints: { minSize: 280, priority: 'high', snap: false },
        children: [
          {
            id: 'split-editors',
            type: 'split',
            orientation: 'horizontal',
            size: 1000,
            isCenterStage: true,
            constraints: { minSize: 180, priority: 'high', snap: false },
            children: [
              {
                id: 'group-editor-1',
                type: 'group',
                size: 1000,
                cachedSize: 1000,
                collapsed: false,
                role: 'document',
                isCenterRootGroup: true,
                emptyBehavior: 'keep',
                constraints: { minSize: 180, priority: 'high', snap: false },
                views: [],
                activeViewId: null
              }
            ]
          }
        ]
      }
    ]
  };
}

export function normalizeTree(
  node: LayoutNode | null | undefined,
  isRoot = true,
  fallbackFactory: () => SplitNode = createFallbackCenterTree
): LayoutNode | null {
  if (!node) return null;

  if (node.type === 'group') {
    if (node.isCenterRootGroup) {
      const validActive =
        node.activeViewId && node.views.includes(node.activeViewId)
          ? node.activeViewId
          : node.views[0] || null;
      return {
        ...node,
        collapsed: false,
        emptyBehavior: 'keep',
        activeViewId: validActive
      };
    }
    if (node.views.length === 0) {
      if (node.edgeSlot) {
        return { ...node, collapsed: true, activeViewId: null };
      }
      if (node.emptyBehavior === 'prune' && !isRoot) {
        return null;
      }
    }
    const validActive =
      node.activeViewId && node.views.includes(node.activeViewId)
        ? node.activeViewId
        : node.views[0] || null;
    return { ...node, activeViewId: validActive };
  }

  const isProtectedSplit =
    node.id === 'split-left-col' ||
    node.id === 'split-right-col' ||
    node.id === 'split-center' ||
    node.id === 'split-editors' ||
    Boolean(node.isCenterStage);

  const nextChildren: LayoutNode[] = [];
  for (let i = 0; i < node.children.length; i++) {
    const child = normalizeTree(node.children[i], false, fallbackFactory);
    if (!child) continue;
    if (
      child.type === 'split' &&
      child.orientation === node.orientation &&
      !child.isCenterStage &&
      child.id !== 'split-left-col' &&
      child.id !== 'split-right-col' &&
      child.id !== 'split-editors'
    ) {
      for (let j = 0; j < child.children.length; j++) {
        nextChildren.push(child.children[j]);
      }
    } else {
      nextChildren.push(child);
    }
  }

  if (node.id === 'split-editors' || node.isCenterStage) {
    if (nextChildren.length === 0) {
      nextChildren.push({
        id: 'group-editor-1',
        type: 'group',
        size: 500,
        cachedSize: 500,
        collapsed: false,
        role: 'document',
        isCenterRootGroup: true,
        emptyBehavior: 'keep',
        constraints: { minSize: 150, priority: 'high', snap: false },
        views: [],
        activeViewId: null
      });
    } else {
      let hasCenterRoot = false;
      for (let i = 0; i < nextChildren.length; i++) {
        const c = nextChildren[i];
        if (c.type === 'group' && c.isCenterRootGroup) {
          hasCenterRoot = true;
          break;
        }
      }
      if (!hasCenterRoot && nextChildren[0].type === 'group') {
        nextChildren[0] = {
          ...nextChildren[0],
          isCenterRootGroup: true,
          emptyBehavior: 'keep',
          collapsed: false
        };
      }
    }
    return { ...node, collapsed: false, children: nextChildren };
  }

  if (nextChildren.length === 0) {
    return isRoot ? fallbackFactory() : null;
  }
  if (nextChildren.length === 1 && !isRoot && !isProtectedSplit) {
    return { ...nextChildren[0], size: node.size };
  }
  return { ...node, children: nextChildren };
}

export function toggleNodeCollapseInTree(root: SplitNode, targetId: string): SplitNode {
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode, parentSplit: SplitNode | null = null): boolean {
    if (node.id === targetId) {
      if (
        (node.type === 'group' && node.isCenterRootGroup) ||
        (node.type === 'split' && node.isCenterStage)
      ) {
        return true;
      }
      if (node.type === 'group' && node.views.length === 0) {
        return true;
      }
      const nextCollapsed = !node.collapsed;
      if (nextCollapsed) {
        node.cachedSize = node.size || 220;
      } else {
        node.size = node.cachedSize || 220;
        if (parentSplit) parentSplit.collapsed = false;
        if (
          node.type === 'split' &&
          node.children.every(c => c.collapsed || (c.type === 'group' && c.views.length === 0))
        ) {
          for (let i = 0; i < node.children.length; i++) {
            const c = node.children[i];
            if (c.type === 'group' && c.views.length > 0) {
              c.collapsed = false;
            }
          }
        }
      }
      node.collapsed = nextCollapsed;
      return true;
    }
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        if (walk(node.children[i], node)) return true;
      }
    }
    return false;
  }

  walk(clone, null);
  return clone;
}

export function toggleEdgeSlotInTree(root: SplitNode, slot: EdgeSlot): SplitNode {
  const scanned = scanEdgeGroups(root);
  const slotMap: Record<EdgeSlot, GroupNode | null> = {
    'left-top': scanned.leftTop,
    'left-bottom': scanned.leftBottom,
    'right-top': scanned.rightTop,
    'right-bottom': scanned.rightBottom,
    bottom: scanned.bottom
  };
  const target = slotMap[slot];
  if (!target) return root;
  return toggleNodeCollapseInTree(root, target.id);
}

/**
 * SPEC 51: EdgeBar(좌·우·하단 스트라이프)에서 특정 뷰 아이콘(`viewId`)을 클릭했을 때:
 * 1) 대상 그룹(`groupId`)이나 부모 컬럼이 접혀 있거나(`collapsed`), 현재 활성 뷰가 `viewId`가 아니면 → 패널을 펼치고 `activeViewId = viewId`로 즉시 전환합니다.
 * 2) 이미 펼쳐져 있고 `activeViewId === viewId`이면 → 패널을 토글하여 접습니다.
 */
export function activateOrToggleEdgeViewInTree(
  root: SplitNode,
  groupId: string,
  viewId: string
): SplitNode {
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode, parentSplit: SplitNode | null = null): boolean {
    if (node.type === 'group' && node.id === groupId) {
      if (!node.views.includes(viewId)) return true;
      const isCurrentlyCollapsed =
        Boolean(node.collapsed) || Boolean(parentSplit?.collapsed);
      if (isCurrentlyCollapsed || node.activeViewId !== viewId) {
        node.collapsed = false;
        node.size = node.size || node.cachedSize || 220;
        node.activeViewId = viewId;
        if (parentSplit) {
          parentSplit.collapsed = false;
          parentSplit.size = parentSplit.size || parentSplit.cachedSize || 240;
        }
      } else {
        if (!node.isCenterRootGroup) {
          node.cachedSize = node.size || 220;
          node.collapsed = true;
        }
      }
      return true;
    }
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        if (walk(node.children[i], node)) return true;
      }
    }
    return false;
  }

  walk(clone, null);
  return clone;
}

export function openViewInDocumentGroupInTree(
  root: SplitNode,
  viewId: string,
  fallbackFactory?: () => SplitNode,
  preferredGroupId?: string,
  replacePreviewViewIds?: ReadonlySet<string>
): {
  rootGrid: SplitNode;
  activeGroupId: string | null;
  replacedViewId?: string | null;
} {
  const clone = cloneLayoutTree(root);
  let existingGroup: GroupNode | null = null;
  let existingParent: SplitNode | null = null;
  let preferredGroup: GroupNode | null = null;
  let preferredParent: SplitNode | null = null;
  let targetDocGroup: GroupNode | null = null;

  function search(node: LayoutNode, parent: SplitNode | null = null) {
    if (node.type === 'group') {
      if (node.views.includes(viewId)) {
        existingGroup = node;
        existingParent = parent;
      }
      if (preferredGroupId && node.id === preferredGroupId) {
        preferredGroup = node;
        preferredParent = parent;
      }
      if ((node.isCenterRootGroup || node.role === 'document') && !targetDocGroup) {
        targetDocGroup = node;
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        search(node.children[i], node);
      }
    }
  }

  search(clone, null);

  if (existingGroup) {
    (existingGroup as GroupNode).collapsed = false;
    (existingGroup as GroupNode).activeViewId = viewId;
    if (existingParent) (existingParent as SplitNode).collapsed = false;
    return {
      rootGrid: clone,
      activeGroupId: (existingGroup as GroupNode).id,
      replacedViewId: null
    };
  }

  const destGroup = preferredGroup || targetDocGroup;
  if (destGroup) {
    const grp = destGroup as GroupNode;
    grp.collapsed = false;
    let replacedViewId: string | null = null;

    if (replacePreviewViewIds && replacePreviewViewIds.size > 0) {
      for (let i = 0; i < grp.views.length; i++) {
        const candidateId = grp.views[i];
        if (replacePreviewViewIds.has(candidateId)) {
          replacedViewId = candidateId;
          grp.views[i] = viewId;
          break;
        }
      }
    }

    if (!replacedViewId) {
      grp.views.push(viewId);
    }

    grp.activeViewId = viewId;
    if (preferredParent) (preferredParent as SplitNode).collapsed = false;
    return {
      rootGrid: (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone,
      activeGroupId: grp.id,
      replacedViewId
    };
  }

  return { rootGrid: clone, activeGroupId: null, replacedViewId: null };
}

/**
 * 그룹에서 활성 탭이 닫혔을 때 MRU(Most Recently Used) 포커스 히스토리 스택을 우선 조회하여
 * 다음 활성 탭 ID를 결정하고, 일치하는 탭이 없으면 인접 인덱스 탭으로 폴백합니다 (SPEC 41).
 */
export function resolveNextActiveViewByMru(
  remainingViews: readonly string[],
  fallbackIdx: number,
  mruViewIds?: readonly string[]
): string | null {
  if (remainingViews.length === 0) return null;
  if (mruViewIds && mruViewIds.length > 0) {
    for (let i = 0; i < mruViewIds.length; i++) {
      const candidate = mruViewIds[i];
      if (remainingViews.includes(candidate)) {
        return candidate;
      }
    }
  }
  const clamped = Math.min(Math.max(0, fallbackIdx), remainingViews.length - 1);
  return remainingViews[clamped] || remainingViews[0] || null;
}

export function closeViewByIdInTree(
  root: SplitNode,
  viewId: string,
  fallbackFactory?: () => SplitNode,
  mruViewIds?: readonly string[]
): SplitNode {
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode) {
    if (node.type === 'group') {
      const idx = node.views.indexOf(viewId);
      if (idx !== -1) {
        node.views.splice(idx, 1);
        if (node.activeViewId === viewId) {
          node.activeViewId = resolveNextActiveViewByMru(
            node.views,
            idx,
            mruViewIds
          );
        }
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        walk(node.children[i]);
      }
    }
  }

  walk(clone);
  return (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone;
}

/**
 * 지정한 그룹 내에서 특정 뷰(`keepViewId`) 및 보호된 뷰(`protectedViewIds`: 고정 탭/닫기 불가 탭)를
 * 제외한 나머지 탭들을 모두 닫습니다.
 */
export function closeOtherViewsInGroupInTree(
  root: SplitNode,
  groupId: string,
  keepViewId: string,
  fallbackFactory?: () => SplitNode,
  protectedViewIds?: ReadonlySet<string>
): SplitNode {
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode): boolean {
    if (node.type === 'group' && node.id === groupId) {
      if (node.views.includes(keepViewId)) {
        const nextViews: string[] = [];
        for (let i = 0; i < node.views.length; i++) {
          const vId = node.views[i];
          if (vId === keepViewId || (protectedViewIds && protectedViewIds.has(vId))) {
            nextViews.push(vId);
          }
        }
        node.views = nextViews;
        node.activeViewId = keepViewId;
      }
      return true;
    }
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        if (walk(node.children[i])) return true;
      }
    }
    return false;
  }

  walk(clone);
  return (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone;
}

/**
 * 지정한 그룹 내에서 기준 탭(`pivotViewId`)의 오른쪽에 위치한 닫기 가능한 모든 탭을 일괄 닫습니다 (SPEC 41).
 */
export function closeViewsToRightInGroupInTree(
  root: SplitNode,
  groupId: string,
  pivotViewId: string,
  fallbackFactory?: () => SplitNode,
  protectedViewIds?: ReadonlySet<string>,
  mruViewIds?: readonly string[]
): SplitNode {
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode): boolean {
    if (node.type === 'group' && node.id === groupId) {
      const pivotIdx = node.views.indexOf(pivotViewId);
      if (pivotIdx !== -1) {
        const nextViews: string[] = [];
        for (let i = 0; i < node.views.length; i++) {
          const vId = node.views[i];
          if (
            i <= pivotIdx ||
            (protectedViewIds && protectedViewIds.has(vId))
          ) {
            nextViews.push(vId);
          }
        }
        node.views = nextViews;
        if (!node.activeViewId || !nextViews.includes(node.activeViewId)) {
          node.activeViewId =
            resolveNextActiveViewByMru(nextViews, pivotIdx, mruViewIds) ||
            pivotViewId;
        }
      }
      return true;
    }
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        if (walk(node.children[i])) return true;
      }
    }
    return false;
  }

  walk(clone);
  return (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone;
}

/**
 * 지정한 그룹 내에서 미저장(`dirty: true`) 상태가 아닌 저장 완료된 모든 탭을 일괄 닫습니다 (`keepViewIds`: `dirty || pinned || closable === false`, SPEC 41).
 */
export function closeSavedViewsInGroupInTree(
  root: SplitNode,
  groupId: string,
  fallbackFactory?: () => SplitNode,
  keepViewIds?: ReadonlySet<string>,
  mruViewIds?: readonly string[]
): SplitNode {
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode): boolean {
    if (node.type === 'group' && node.id === groupId) {
      const nextViews: string[] = [];
      for (let i = 0; i < node.views.length; i++) {
        const vId = node.views[i];
        if (keepViewIds && keepViewIds.has(vId)) {
          nextViews.push(vId);
        }
      }
      node.views = nextViews;
      if (!node.activeViewId || !nextViews.includes(node.activeViewId)) {
        node.activeViewId = resolveNextActiveViewByMru(
          nextViews,
          nextViews.length - 1,
          mruViewIds
        );
      }
      return true;
    }
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        if (walk(node.children[i])) return true;
      }
    }
    return false;
  }

  walk(clone);
  return (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone;
}

/**
 * 지정한 그룹 내에서 보호된 탭(`pinned` / `closable === false`)을 제외한 모든 탭을 일괄 닫습니다 (SPEC 41).
 */
export function closeAllViewsInGroupInTree(
  root: SplitNode,
  groupId: string,
  fallbackFactory?: () => SplitNode,
  protectedViewIds?: ReadonlySet<string>,
  mruViewIds?: readonly string[]
): SplitNode {
  return closeSavedViewsInGroupInTree(
    root,
    groupId,
    fallbackFactory,
    protectedViewIds,
    mruViewIds
  );
}

export function dockViewToTargetInTree(
  root: SplitNode,
  viewId: string,
  targetGroupId: string,
  zone: DockZone,
  defaultRole: GroupRole = 'any',
  fallbackFactory?: () => SplitNode
): { rootGrid: SplitNode; activeGroupId: string } {
  const clone = cloneLayoutTree(root);

  function removeView(node: LayoutNode) {
    if (node.type === 'group') {
      const idx = node.views.indexOf(viewId);
      if (idx !== -1) {
        node.views.splice(idx, 1);
        if (node.activeViewId === viewId) {
          node.activeViewId = node.views[0] || null;
        }
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        removeView(node.children[i]);
      }
    }
  }

  removeView(clone);

  if (zone === 'center') {
    let matched = false;
    function addCenter(node: LayoutNode, parent: SplitNode | null = null) {
      if (matched) return;
      if (node.type === 'group' && node.id === targetGroupId) {
        if (!node.views.includes(viewId)) node.views.push(viewId);
        node.activeViewId = viewId;
        node.collapsed = false;
        if (parent) parent.collapsed = false;
        matched = true;
      } else if (node.type === 'split') {
        for (let i = 0; i < node.children.length; i++) {
          addCenter(node.children[i], node);
          if (matched) return;
        }
      }
    }
    addCenter(clone, null);
    return {
      activeGroupId: targetGroupId,
      rootGrid: (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone
    };
  }

  const splitOrientation = zone === 'left' || zone === 'right' ? 'horizontal' : 'vertical';
  const insertBefore = zone === 'left' || zone === 'top';
  const newGroupId = createUniqueTreeId('group');
  let splitMatched = false;

  function splitTarget(node: LayoutNode): LayoutNode {
    if (node.type === 'split' && !splitMatched) {
      const nextChildren: LayoutNode[] = new Array(node.children.length);
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (!splitMatched && child.type === 'group' && child.id === targetGroupId) {
          splitMatched = true;
          const halfSize = Math.max(130, Math.round((child.size || 280) / 2));
          const newGroup: GroupNode = {
            id: newGroupId,
            type: 'group',
            size: halfSize,
            cachedSize: halfSize,
            collapsed: false,
            role: defaultRole,
            emptyBehavior: 'prune',
            constraints: { minSize: 120, priority: 'normal', snap: true },
            views: [viewId],
            activeViewId: viewId
          };
          const updatedTargetGroup: GroupNode = { ...child, size: halfSize };
          nextChildren[i] = {
            id: createUniqueTreeId('split'),
            type: 'split',
            orientation: splitOrientation,
            size: child.size || 280,
            children: insertBefore
              ? [newGroup, updatedTargetGroup]
              : [updatedTargetGroup, newGroup]
          };
        } else {
          nextChildren[i] = splitTarget(child);
        }
      }
      node.children = nextChildren;
    }
    return node;
  }

  const mutated = splitTarget(clone);
  return {
    activeGroupId: newGroupId,
    rootGrid: (normalizeTree(mutated, true, fallbackFactory) as SplitNode) || clone
  };
}

export function dockViewToEdgeSlotInTree(
  root: SplitNode,
  viewId: string,
  slot: EdgeSlot,
  fallbackFactory?: () => SplitNode
): { rootGrid: SplitNode; activeGroupId: string } {
  const clone = cloneLayoutTree(root);

  function removeView(node: LayoutNode) {
    if (node.type === 'group') {
      const idx = node.views.indexOf(viewId);
      if (idx !== -1) {
        node.views.splice(idx, 1);
        if (node.activeViewId === viewId) {
          node.activeViewId = node.views[0] || null;
        }
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        removeView(node.children[i]);
      }
    }
  }

  removeView(clone);

  let targetGroupId = '';

  function attachToEdge(node: LayoutNode, parentSplit: SplitNode | null = null): boolean {
    if (node.type === 'group' && node.edgeSlot === slot) {
      if (!node.views.includes(viewId)) {
        node.views.push(viewId);
      }
      node.activeViewId = viewId;
      node.collapsed = false;
      node.size = node.cachedSize || node.size || 240;
      if (parentSplit) {
        parentSplit.collapsed = false;
        parentSplit.size = parentSplit.cachedSize || parentSplit.size || 240;
      }
      targetGroupId = node.id;
      return true;
    }
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        if (attachToEdge(node.children[i], node)) {
          node.collapsed = false;
          return true;
        }
      }
    }
    return false;
  }

    if (
      !attachToEdge(clone, null)
    ) {
      const createdGroup: GroupNode = {
        id: `group-${slot}`,
        type: 'group',
        size: slot === 'bottom' ? 210 : 250,
        cachedSize: slot === 'bottom' ? 210 : 250,
        collapsed: false,
        role: 'tool',
        emptyBehavior: 'prune',
        edgeSlot: slot,
        constraints: {
          minSize: slot === 'bottom' ? 110 : 160,
          maxSize: slot === 'bottom' ? 520 : 560,
          priority: 'fixed',
          snap: true
        },
        views: [viewId],
        activeViewId: viewId
      };
      targetGroupId = createdGroup.id;

      const mainRow: SplitNode =
        clone.orientation === 'horizontal'
          ? clone
          : ((clone.children.find(
              c => c.type === 'split' && c.orientation === 'horizontal'
            ) as SplitNode | undefined) || clone);

      if (slot === 'left-top' || slot === 'left-bottom') {
        const existingLeftIdx = mainRow.children.findIndex(
          c =>
            (c.type === 'split' &&
              c.orientation === 'vertical' &&
              c.children.some(
                ch =>
                  ch.type === 'group' &&
                  (ch.edgeSlot === 'left-top' || ch.edgeSlot === 'left-bottom')
              )) ||
            (c.type === 'group' &&
              (c.edgeSlot === 'left-top' || c.edgeSlot === 'left-bottom'))
        );
        if (existingLeftIdx !== -1) {
          const existing = mainRow.children[existingLeftIdx];
          if (existing.type === 'split') {
            if (slot === 'left-top') existing.children.unshift(createdGroup);
            else existing.children.push(createdGroup);
            existing.collapsed = false;
          } else {
            mainRow.children[existingLeftIdx] = {
              id: createUniqueTreeId('split'),
              type: 'split',
              orientation: 'vertical',
              size: existing.size || 240,
              cachedSize: existing.cachedSize || 240,
              collapsed: false,
              constraints: { minSize: 170, maxSize: 520, priority: 'fixed', snap: true },
              children:
                slot === 'left-top'
                  ? [createdGroup, existing]
                  : [existing, createdGroup]
            };
          }
        } else {
          mainRow.children.unshift(createdGroup);
        }
      } else if (slot === 'right-top' || slot === 'right-bottom') {
        const existingRightIdx = mainRow.children.findIndex(
          c =>
            (c.type === 'split' &&
              c.orientation === 'vertical' &&
              c.children.some(
                ch =>
                  ch.type === 'group' &&
                  (ch.edgeSlot === 'right-top' || ch.edgeSlot === 'right-bottom')
              )) ||
            (c.type === 'group' &&
              (c.edgeSlot === 'right-top' || c.edgeSlot === 'right-bottom'))
        );
        if (existingRightIdx !== -1) {
          const existing = mainRow.children[existingRightIdx];
          if (existing.type === 'split') {
            if (slot === 'right-top') existing.children.unshift(createdGroup);
            else existing.children.push(createdGroup);
            existing.collapsed = false;
          } else {
            mainRow.children[existingRightIdx] = {
              id: createUniqueTreeId('split'),
              type: 'split',
              orientation: 'vertical',
              size: existing.size || 270,
              cachedSize: existing.cachedSize || 270,
              collapsed: false,
              constraints: { minSize: 190, maxSize: 560, priority: 'fixed', snap: true },
              children:
                slot === 'right-top'
                  ? [createdGroup, existing]
                  : [existing, createdGroup]
            };
          }
        } else {
          mainRow.children.push(createdGroup);
        }
      } else if (slot === 'bottom') {
        const centerCol = mainRow.children.find(
          c =>
            c.type === 'split' &&
            c.orientation === 'vertical' &&
            (c.isCenterStage ||
              !c.children.some(
                ch =>
                  ch.type === 'group' &&
                  (ch.edgeSlot === 'left-top' ||
                    ch.edgeSlot === 'left-bottom' ||
                    ch.edgeSlot === 'right-top' ||
                    ch.edgeSlot === 'right-bottom')
              ))
        ) as SplitNode | undefined;
        if (centerCol) {
          centerCol.children.push(createdGroup);
        } else {
          mainRow.children.push(createdGroup);
        }
      }
    }

  return {
    activeGroupId: targetGroupId,
    rootGrid: (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone
  };
}

/**
 * 워크벤치 컨테이너의 최외곽 테두리(`left` | `right` | `top` | `bottom`)로 탭을 드롭했을 때
 * 전체 폭 또는 전체 높이를 가로지르는 루트 레벨 분할 패널로 도킹합니다.
 */
export function dockViewToRootEdgeInTree(
  root: SplitNode,
  viewId: string,
  zone: Exclude<DockZone, 'center'>,
  defaultRole: GroupRole = 'any',
  fallbackFactory?: () => SplitNode
): { rootGrid: SplitNode; activeGroupId: string } {
  // 자체 단일 그룹 루트 분할 방지 (Self-Split No-Op Guard)
  let sourceGroup: GroupNode | null = null;
  let activeGroupCount = 0;
  function inspectGroups(node: LayoutNode) {
    if (node.type === 'group') {
      if (node.views.length > 0 && !node.collapsed) {
        activeGroupCount += 1;
      }
      if (node.views.includes(viewId)) {
        sourceGroup = node;
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        inspectGroups(node.children[i]);
      }
    }
  }
  inspectGroups(root);

  const src = sourceGroup as GroupNode | null;
  if (src && src.views.length === 1) {
    if (activeGroupCount <= 1) {
      return { rootGrid: root, activeGroupId: src.id };
    }
    const targetOrientation =
      zone === 'left' || zone === 'right' ? 'horizontal' : 'vertical';
    if (root.orientation === targetOrientation && root.children.length > 0) {
      const edgeChild =
        zone === 'left' || zone === 'top'
          ? root.children[0]
          : root.children[root.children.length - 1];
      if (edgeChild.type === 'group' && edgeChild.id === src.id) {
        return { rootGrid: root, activeGroupId: src.id };
      }
    }
  }

  const clone = cloneLayoutTree(root);

  function removeView(node: LayoutNode) {
    if (node.type === 'group') {
      const idx = node.views.indexOf(viewId);
      if (idx !== -1) {
        node.views.splice(idx, 1);
        if (node.activeViewId === viewId) {
          node.activeViewId = node.views[0] || null;
        }
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        removeView(node.children[i]);
      }
    }
  }

  removeView(clone);

  const newGroupId = createUniqueTreeId(`group-root-${zone}`);
  const newGroup: GroupNode = {
    id: newGroupId,
    type: 'group',
    size: 240,
    cachedSize: 240,
    collapsed: false,
    role: defaultRole,
    emptyBehavior: 'prune',
    constraints: { minSize: 120, priority: 'normal', snap: true },
    views: [viewId],
    activeViewId: viewId
  };

  let mutatedRoot: SplitNode = clone;

  if (zone === 'left' || zone === 'right') {
    if (clone.orientation === 'horizontal') {
      if (zone === 'left') clone.children.unshift(newGroup);
      else clone.children.push(newGroup);
      mutatedRoot = clone;
    } else {
      clone.id = clone.id === 'root-split' ? 'split-main-col' : clone.id;
      mutatedRoot = {
        id: 'root-split',
        type: 'split',
        orientation: 'horizontal',
        size: 1000,
        children: zone === 'left' ? [newGroup, clone] : [clone, newGroup]
      };
    }
  } else {
    if (clone.orientation === 'vertical') {
      if (zone === 'top') clone.children.unshift(newGroup);
      else clone.children.push(newGroup);
      mutatedRoot = clone;
    } else {
      clone.id = clone.id === 'root-split' ? 'split-main-row' : clone.id;
      mutatedRoot = {
        id: 'root-split',
        type: 'split',
        orientation: 'vertical',
        size: 1000,
        children: zone === 'top' ? [newGroup, clone] : [clone, newGroup]
      };
    }
  }

  return {
    activeGroupId: newGroupId,
    rootGrid:
      (normalizeTree(mutatedRoot, true, fallbackFactory) as SplitNode) || mutatedRoot
  };
}

/**
 * 같은 그룹 내 탭 순서를 변경하거나, 다른 그룹의 탭 바 특정 인덱스(`targetIndex`)로 뷰를 이동합니다.
 * `pinnedViewIds`가 제공되면 고정 탭은 좌측 고정 영역 내로, 일반 탭은 일반 영역 내로 삽입 인덱스를 자동 클램핑합니다.
 */
export function reorderGroupViewInTree(
  root: SplitNode,
  targetGroupId: string,
  viewId: string,
  targetIndex: number,
  fallbackFactory?: () => SplitNode,
  pinnedViewIds?: ReadonlySet<string>
): SplitNode {
  const clone = cloneLayoutTree(root);

  function removeExisting(node: LayoutNode) {
    if (node.type === 'group') {
      const idx = node.views.indexOf(viewId);
      if (idx !== -1) {
        node.views.splice(idx, 1);
        if (node.activeViewId === viewId) {
          node.activeViewId = node.views[Math.min(idx, node.views.length - 1)] || null;
        }
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        removeExisting(node.children[i]);
      }
    }
  }

  removeExisting(clone);

  function insertAtTarget(node: LayoutNode, parent: SplitNode | null = null): boolean {
    if (node.type === 'group' && node.id === targetGroupId) {
      let minIdx = 0;
      let maxIdx = node.views.length;
      if (pinnedViewIds) {
        let pinnedCount = 0;
        for (let i = 0; i < node.views.length; i++) {
          if (pinnedViewIds.has(node.views[i])) {
            pinnedCount += 1;
          }
        }
        if (pinnedViewIds.has(viewId)) {
          maxIdx = pinnedCount;
        } else {
          minIdx = pinnedCount;
        }
      }
      const clampedIdx = Math.max(minIdx, Math.min(maxIdx, targetIndex));
      node.views.splice(clampedIdx, 0, viewId);
      node.activeViewId = viewId;
      node.collapsed = false;
      if (parent) parent.collapsed = false;
      return true;
    }
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        if (insertAtTarget(node.children[i], node)) return true;
      }
    }
    return false;
  }

  insertAtTarget(clone, null);
  return (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone;
}

export function equalizeSplitChildrenInTree(root: SplitNode, splitId: string): SplitNode {
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode): boolean {
    if (node.type === 'split') {
      if (node.id === splitId) {
        const count = node.children.length;
        if (count > 0) {
          const equalSize = Math.round(1000 / count);
          for (let i = 0; i < count; i++) {
            const c = node.children[i];
            if (c.type === 'group' && c.views.length > 0) {
              c.collapsed = false;
            } else if (c.type === 'split') {
              c.collapsed = false;
            }
            c.size = equalSize;
            c.cachedSize = equalSize;
          }
        }
        return true;
      }
      for (let i = 0; i < node.children.length; i++) {
        if (walk(node.children[i])) return true;
      }
    }
    return false;
  }

  walk(clone);
  return clone;
}

export function scanEdgeGroups(root: SplitNode): EdgeGroupsScanResult {
  const result: EdgeGroupsScanResult = {
    leftCol: null,
    leftTop: null,
    leftBottom: null,
    rightCol: null,
    rightTop: null,
    rightBottom: null,
    bottom: null,
    leftVisible: false,
    rightVisible: false
  };

  function scan(node: LayoutNode) {
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        const c = node.children[i];
        if (c.type === 'group') {
          if (c.edgeSlot === 'left-top' || c.edgeSlot === 'left-bottom') {
            if (!result.leftCol && node.orientation === 'vertical') result.leftCol = node;
          } else if (c.edgeSlot === 'right-top' || c.edgeSlot === 'right-bottom') {
            if (!result.rightCol && node.orientation === 'vertical') result.rightCol = node;
          }
        }
        scan(c);
      }
    } else {
      if (node.edgeSlot === 'left-top') result.leftTop = node;
      else if (node.edgeSlot === 'left-bottom') result.leftBottom = node;
      else if (node.edgeSlot === 'right-top') result.rightTop = node;
      else if (node.edgeSlot === 'right-bottom') result.rightBottom = node;
      else if (node.edgeSlot === 'bottom') result.bottom = node;
    }
  }

  scan(root);
  result.leftVisible = Boolean(
    (result.leftCol && !isSubtreeCollapsed(result.leftCol)) ||
      (result.leftTop && !isSubtreeCollapsed(result.leftTop)) ||
      (result.leftBottom && !isSubtreeCollapsed(result.leftBottom))
  );
  result.rightVisible = Boolean(
    (result.rightCol && !isSubtreeCollapsed(result.rightCol)) ||
      (result.rightTop && !isSubtreeCollapsed(result.rightTop)) ||
      (result.rightBottom && !isSubtreeCollapsed(result.rightBottom))
  );
  return result;
}

export function deserializeLayoutTree(
  rawJson: string,
  fallbackFactory: () => SplitNode = createFallbackCenterTree
): SplitNode | null {
  try {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object' || parsed.type !== 'split') {
      return null;
    }
    const normalized = normalizeTree(parsed as SplitNode, true, fallbackFactory);
    return normalized && normalized.type === 'split' ? normalized : null;
  } catch {
    return null;
  }
}

/**
 * 복원된 레이아웃 트리에서 현재 레지스트리에 더 이상 존재하지 않는 고아 뷰(Orphan View) ID를 제거하고,
 * 활성 탭(`activeViewId`)과 빈 그룹을 안전하게 재정규화합니다.
 */
export function reconcileRestoredTree(
  root: SplitNode,
  validViewIds: ReadonlySet<string>,
  fallbackFactory: () => SplitNode = createFallbackCenterTree
): SplitNode {
  const clone = cloneLayoutTree(root);

  function pruneOrphans(node: LayoutNode) {
    if (node.type === 'group') {
      const filteredViews: string[] = [];
      for (let i = 0; i < node.views.length; i++) {
        const vId = node.views[i];
        if (validViewIds.has(vId) && !filteredViews.includes(vId)) {
          filteredViews.push(vId);
        }
      }
      node.views = filteredViews;
      if (!node.activeViewId || !filteredViews.includes(node.activeViewId)) {
        node.activeViewId = filteredViews[0] || null;
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        pruneOrphans(node.children[i]);
      }
    }
  }

  pruneOrphans(clone);
  const normalized = normalizeTree(clone, true, fallbackFactory);
  return normalized && normalized.type === 'split' ? normalized : fallbackFactory();
}

/**
 * 두 그룹의 구조적 슬롯 정체성(`id`, `edgeSlot`, `isCenterRootGroup`, `size`)은 보존한 채
 * 내부 탭 목록(`views`)과 `activeViewId`만 1:1로 맞바꿉니다 (SPEC 08).
 */
export function swapGroupsInTree(
  root: SplitNode,
  sourceGroupId: string,
  targetGroupId: string
): SplitNode {
  if (!sourceGroupId || !targetGroupId || sourceGroupId === targetGroupId) {
    return root;
  }

  const clone = cloneLayoutTree(root);
  let sourceGroup: GroupNode | null = null;
  let targetGroup: GroupNode | null = null;

  function findBoth(node: LayoutNode) {
    if (node.type === 'group') {
      if (node.id === sourceGroupId) sourceGroup = node;
      else if (node.id === targetGroupId) targetGroup = node;
    } else {
      for (let i = 0; i < node.children.length; i++) {
        findBoth(node.children[i]);
      }
    }
  }

  findBoth(clone);
  const src = sourceGroup as GroupNode | null;
  const dst = targetGroup as GroupNode | null;
  if (!src || !dst) return root;

  const tempViews = src.views.slice();
  const tempActive = src.activeViewId;

  src.views = dst.views.slice();
  src.activeViewId = dst.activeViewId;
  src.collapsed = src.views.length === 0 && !src.isCenterRootGroup;

  dst.views = tempViews;
  dst.activeViewId = tempActive;
  dst.collapsed = dst.views.length === 0 && !dst.isCenterRootGroup;

  return clone;
}

/**
 * 소스 그룹(`sourceGroupId`)의 모든 탭을 대상 그룹(`targetGroupId`)의 지정된 `zone`으로
 * 통째로 분할 이동하거나 병합합니다 (SPEC 08).
 */
export function dockGroupToTargetInTree(
  root: SplitNode,
  sourceGroupId: string,
  targetGroupId: string,
  zone: DockZone,
  fallbackFactory?: () => SplitNode
): { rootGrid: SplitNode; activeGroupId: string } {
  if (!sourceGroupId || !targetGroupId || sourceGroupId === targetGroupId) {
    return { rootGrid: root, activeGroupId: targetGroupId || sourceGroupId };
  }

  if (zone === 'center') {
    return {
      rootGrid: swapGroupsInTree(root, sourceGroupId, targetGroupId),
      activeGroupId: targetGroupId
    };
  }

  const clone = cloneLayoutTree(root);
  let extractedViews: string[] = [];
  let extractedActive: string | null = null;
  let extractedRole: GroupRole = 'document';

  function extractSource(node: LayoutNode) {
    if (node.type === 'group') {
      if (node.id === sourceGroupId) {
        extractedViews = node.views.slice();
        extractedActive = node.activeViewId;
        extractedRole = node.role;
        node.views = [];
        node.activeViewId = null;
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        extractSource(node.children[i]);
      }
    }
  }

  extractSource(clone);
  if (extractedViews.length === 0) {
    return { rootGrid: root, activeGroupId: sourceGroupId };
  }

  const splitOrientation = zone === 'left' || zone === 'right' ? 'horizontal' : 'vertical';
  const insertBefore = zone === 'left' || zone === 'top';
  const newGroupId = createUniqueTreeId('group');
  let splitMatched = false;

  function splitTarget(node: LayoutNode): LayoutNode {
    if (node.type === 'split' && !splitMatched) {
      const nextChildren: LayoutNode[] = new Array(node.children.length);
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (!splitMatched && child.type === 'group' && child.id === targetGroupId) {
          splitMatched = true;
          const halfSize = Math.max(130, Math.round((child.size || 280) / 2));
          const newGroup: GroupNode = {
            id: newGroupId,
            type: 'group',
            size: halfSize,
            cachedSize: halfSize,
            collapsed: false,
            role: extractedRole,
            emptyBehavior: 'prune',
            constraints: { minSize: 120, priority: 'normal', snap: true },
            views: extractedViews,
            activeViewId: extractedActive || extractedViews[0] || null
          };
          const updatedTargetGroup: GroupNode = { ...child, size: halfSize };
          nextChildren[i] = {
            id: createUniqueTreeId('split'),
            type: 'split',
            orientation: splitOrientation,
            size: child.size || 280,
            children: insertBefore
              ? [newGroup, updatedTargetGroup]
              : [updatedTargetGroup, newGroup]
          };
        } else {
          nextChildren[i] = splitTarget(child);
        }
      }
      node.children = nextChildren;
    }
    return node;
  }

  const mutated = splitTarget(clone);
  return {
    activeGroupId: newGroupId,
    rootGrid: (normalizeTree(mutated, true, fallbackFactory) as SplitNode) || clone
  };
}

/**
 * 소스 그룹(`sourceGroupId`)의 모든 탭을 워크벤치 최외곽 루트 분할 영역으로 통째 이동합니다 (SPEC 08).
 */
export function dockGroupToRootEdgeInTree(
  root: SplitNode,
  sourceGroupId: string,
  zone: Exclude<DockZone, 'center'>,
  fallbackFactory?: () => SplitNode
): { rootGrid: SplitNode; activeGroupId: string } {
  const clone = cloneLayoutTree(root);
  let extractedViews: string[] = [];
  let extractedActive: string | null = null;
  let extractedRole: GroupRole = 'document';
  let activeGroupCount = 0;

  function inspectAndExtract(node: LayoutNode) {
    if (node.type === 'group') {
      if (node.views.length > 0 && !node.collapsed) {
        activeGroupCount += 1;
      }
      if (node.id === sourceGroupId) {
        extractedViews = node.views.slice();
        extractedActive = node.activeViewId;
        extractedRole = node.role;
        node.views = [];
        node.activeViewId = null;
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        inspectAndExtract(node.children[i]);
      }
    }
  }

  inspectAndExtract(clone);
  if (extractedViews.length === 0 || activeGroupCount <= 1) {
    return { rootGrid: root, activeGroupId: sourceGroupId };
  }

  const newGroupId = createUniqueTreeId(`group-root-${zone}`);
  const newGroup: GroupNode = {
    id: newGroupId,
    type: 'group',
    size: 240,
    cachedSize: 240,
    collapsed: false,
    role: extractedRole,
    emptyBehavior: 'prune',
    constraints: { minSize: 120, priority: 'normal', snap: true },
    views: extractedViews,
    activeViewId: extractedActive || extractedViews[0] || null
  };

  let mutatedRoot: SplitNode = clone;
  if (zone === 'left' || zone === 'right') {
    if (clone.orientation === 'horizontal') {
      if (zone === 'left') clone.children.unshift(newGroup);
      else clone.children.push(newGroup);
      mutatedRoot = clone;
    } else {
      clone.id = clone.id === 'root-split' ? 'split-main-col' : clone.id;
      mutatedRoot = {
        id: 'root-split',
        type: 'split',
        orientation: 'horizontal',
        size: 1000,
        children: zone === 'left' ? [newGroup, clone] : [clone, newGroup]
      };
    }
  } else {
    if (clone.orientation === 'vertical') {
      if (zone === 'top') clone.children.unshift(newGroup);
      else clone.children.push(newGroup);
      mutatedRoot = clone;
    } else {
      clone.id = clone.id === 'root-split' ? 'split-main-row' : clone.id;
      mutatedRoot = {
        id: 'root-split',
        type: 'split',
        orientation: 'vertical',
        size: 1000,
        children: zone === 'top' ? [newGroup, clone] : [clone, newGroup]
      };
    }
  }

  return {
    activeGroupId: newGroupId,
    rootGrid:
      (normalizeTree(mutatedRoot, true, fallbackFactory) as SplitNode) || mutatedRoot
  };
}

/**
 * SPEC 46: 그리드 그룹(`groupId`)에 속한 모든 탭(`views`, `activeViewId`)을 추출하여
 * 다중 탭 플로팅 창으로 분리할 수 있도록 그리드에서 비우고 트리를 정규화합니다.
 */
export function extractGroupViewsForFloatingInTree(
  root: SplitNode,
  groupId: string,
  fallbackFactory?: () => SplitNode
): {
  rootGrid: SplitNode;
  extractedViews: string[];
  extractedActiveViewId: string | null;
} {
  const clone = cloneLayoutTree(root);
  let extractedViews: string[] = [];
  let extractedActiveViewId: string | null = null;

  function extract(node: LayoutNode): boolean {
    if (node.type === 'group') {
      if (node.id === groupId && node.views.length > 0) {
        extractedViews = node.views.slice();
        extractedActiveViewId = node.activeViewId || extractedViews[0] || null;
        node.views = [];
        node.activeViewId = null;
        return true;
      }
      return false;
    }
    for (let i = 0; i < node.children.length; i++) {
      if (extract(node.children[i])) return true;
    }
    return false;
  }

  extract(clone);
  if (extractedViews.length === 0) {
    return {
      rootGrid: root,
      extractedViews: [],
      extractedActiveViewId: null
    };
  }

  const normalized =
    (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone;
  return {
    rootGrid: normalized,
    extractedViews,
    extractedActiveViewId
  };
}

/**
 * SPEC 48: 2D 픽셀 기하학 좌표(`groupRects`)를 기반으로 현재 그룹(`currentGroupId`)에서
 * 지정한 방향(`'left' | 'right' | 'up' | 'down'`)에 위치한 가장 가까운 활성 그리드 그룹 ID를 탐색합니다.
 * (Zero-Allocation 순수 스캔)
 */
export function findAdjacentGroupId(
  groupRects: Record<string, GroupGeometry>,
  currentGroupId: string,
  direction: 'left' | 'right' | 'up' | 'down'
): string | null {
  const current = groupRects[currentGroupId];
  if (!current || current.collapsed || current.width <= 1 || current.height <= 1) {
    return null;
  }

  const curCenterX = current.left + current.width * 0.5;
  const curCenterY = current.top + current.height * 0.5;
  const curRight = current.left + current.width;
  const curBottom = current.top + current.height;

  let bestId: string | null = null;
  let bestScore = Infinity;

  for (const id in groupRects) {
    if (id === currentGroupId) continue;
    const cand = groupRects[id];
    if (!cand || cand.collapsed || cand.width <= 1 || cand.height <= 1) {
      continue;
    }

    const candCenterX = cand.left + cand.width * 0.5;
    const candCenterY = cand.top + cand.height * 0.5;
    const candRight = cand.left + cand.width;
    const candBottom = cand.top + cand.height;

    let primaryDist = 0;
    let crossDist = 0;

    if (direction === 'left') {
      if (candCenterX >= curCenterX - 1) continue;
      primaryDist = Math.max(0, current.left - candRight);
      const overlapY =
        Math.min(curBottom, candBottom) - Math.max(current.top, cand.top);
      crossDist = overlapY > 0 ? 0 : Math.abs(curCenterY - candCenterY);
    } else if (direction === 'right') {
      if (candCenterX <= curCenterX + 1) continue;
      primaryDist = Math.max(0, cand.left - curRight);
      const overlapY =
        Math.min(curBottom, candBottom) - Math.max(current.top, cand.top);
      crossDist = overlapY > 0 ? 0 : Math.abs(curCenterY - candCenterY);
    } else if (direction === 'up') {
      if (candCenterY >= curCenterY - 1) continue;
      primaryDist = Math.max(0, current.top - candBottom);
      const overlapX =
        Math.min(curRight, candRight) - Math.max(current.left, cand.left);
      crossDist = overlapX > 0 ? 0 : Math.abs(curCenterX - candCenterX);
    } else {
      if (candCenterY <= curCenterY + 1) continue;
      primaryDist = Math.max(0, cand.top - curBottom);
      const overlapX =
        Math.min(curRight, candRight) - Math.max(current.left, cand.left);
      crossDist = overlapX > 0 ? 0 : Math.abs(curCenterX - candCenterX);
    }

    const centerTieBreaker =
      Math.abs(curCenterX - candCenterX) * 0.01 +
      Math.abs(curCenterY - candCenterY) * 0.01;
    const score = primaryDist + crossDist * 2.5 + centerTieBreaker;

    if (score < bestScore) {
      bestScore = score;
      bestId = id;
    }
  }

  return bestId;
}
