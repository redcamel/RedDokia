import type {
  DockZone,
  EdgeGroupsScanResult,
  EdgeSlot,
  GroupGeometry,
  GroupNode,
  GroupRole,
  LayoutNode,
  LayoutOrientation,
  RedDokiaContentsZoneValue,
  RedDokiaEdgeBarZoneValue,
  RedDokiaGroupSchema,
  RedDokiaLayoutNodeSchema,
  RedDokiaLayoutSchema,
  RedDokiaSplitSchema,
  RedDokiaViewSchema,
  RedDokiaZoneLayoutShorthand,
  SplitNode
} from './types';

let _treeNodeUidCounter = 0;

function createUniqueTreeId(prefix: string): string {
  _treeNodeUidCounter = (_treeNodeUidCounter + 1) & 0x7fffffff;
  return `${prefix}-${Date.now().toString(36).slice(-4)}-${_treeNodeUidCounter.toString(36)}`;
}

interface InternalGroupSchema extends RedDokiaGroupSchema {
  role?: GroupRole;
  edgeSlot?: EdgeSlot;
  edgeBar?: boolean;
  drawer?: boolean;
  collapsed?: boolean;
  contentsStage?: boolean;
}

interface InternalSplitSchema extends Omit<RedDokiaSplitSchema, 'children'> {
  collapsed?: boolean;
  contentsStage?: boolean;
  children: InternalNodeSchema[];
}

type InternalNodeSchema =
  | InternalSplitSchema
  | InternalGroupSchema
  | string[];

function isSplitSchemaNode(
  spec: RedDokiaContentsZoneValue | RedDokiaLayoutNodeSchema | InternalNodeSchema
): spec is InternalSplitSchema {
  if (Array.isArray(spec) || typeof spec !== 'object' || spec === null) {
    return false;
  }
  if (spec.type === 'row' || spec.type === 'col') {
    return true;
  }
  return (
    Array.isArray(spec.children) &&
    spec.children.length > 0 &&
    typeof spec.children[0] !== 'string'
  );
}

function hasZoneValueContent(
  spec: RedDokiaContentsZoneValue | RedDokiaEdgeBarZoneValue | InternalGroupSchema | undefined
): boolean {
  if (!spec) return false;
  if (Array.isArray(spec)) return spec.length > 0;
  return Array.isArray(spec.children) && spec.children.length > 0;
}

function extractZoneExplicitSize(
  spec: RedDokiaContentsZoneValue | RedDokiaEdgeBarZoneValue | InternalGroupSchema | undefined
): number | undefined {
  if (!spec || Array.isArray(spec)) return undefined;
  return spec.size;
}

function extractEdgeBarViews(
  spec: RedDokiaEdgeBarZoneValue | undefined
): string[] {
  if (!spec) return [];
  if (Array.isArray(spec)) return spec.slice();
  return Array.isArray(spec.children) ? spec.children.slice() : [];
}

function toEdgeBarSpec(
  edgeBarSpec: RedDokiaEdgeBarZoneValue | undefined
): InternalGroupSchema | undefined {
  if (!edgeBarSpec) return undefined;
  const edgeViews = extractEdgeBarViews(edgeBarSpec);
  const edgeObj = Array.isArray(edgeBarSpec)
    ? { children: edgeViews }
    : edgeBarSpec;
  return {
    ...edgeObj,
    children: edgeViews,
    edgeBar: true,
  };
}

function buildSideColumnNode(
  topSpec: InternalGroupSchema | undefined,
  bottomSpec: InternalGroupSchema | undefined,
  options: {
    splitId: string;
    topId: string;
    bottomId: string;
    topSlot?: EdgeSlot;
    bottomSlot?: EdgeSlot;
    colSize: number;
  }
): InternalNodeSchema | null {
  const hasTop = hasZoneValueContent(topSpec);
  const hasBottom = hasZoneValueContent(bottomSpec);
  if (!hasTop && !hasBottom) return null;

  const { splitId, topId, bottomId, topSlot, bottomSlot, colSize } = options;

  if (hasTop && hasBottom) {
    return {
      type: 'col',
      id: splitId,
      size: colSize,
      minSize: 120,
      children: [
        buildZoneNodeSchema(topSpec, {
          id: topId,
          role: 'tool',
          edgeSlot: topSlot,
          size: 500,
        }),
        buildZoneNodeSchema(bottomSpec, {
          id: bottomId,
          role: 'tool',
          edgeSlot: bottomSlot,
          size: 500,
        }),
      ],
    };
  }

  if (hasTop) {
    return buildZoneNodeSchema(topSpec, {
      id: topId,
      role: 'tool',
      edgeSlot: topSlot,
      size: colSize,
      minSize: 120,
    });
  }

  return buildZoneNodeSchema(bottomSpec, {
    id: bottomId,
    role: 'tool',
    edgeSlot: bottomSlot,
    size: colSize,
    minSize: 120,
  });
}

function buildZoneNodeSchema(
  spec: RedDokiaContentsZoneValue | InternalGroupSchema | undefined,
  defaults: {
    id: string;
    role: GroupRole;
    edgeSlot?: EdgeSlot;
    contentsStage?: boolean;
    size: number;
    minSize?: number;
  }
): InternalNodeSchema {
  const {
    id: defId,
    role: defRole,
    edgeSlot: defEdgeSlot,
    contentsStage: defContentsStage,
    size: defSize,
    minSize: defMinSize
  } = defaults;

  if (!spec || Array.isArray(spec)) {
    const children = Array.isArray(spec) ? spec.slice() : [];
    return {
      id: defId,
      role: defRole,
      edgeSlot: defEdgeSlot,
      contentsStage: defContentsStage,
      size: defSize,
      minSize: defMinSize,
      children,
      activeViewId: children[0] || null,
    };
  }

  if (isSplitSchemaNode(spec)) {
    const { id, size, minSize, contentsStage } = spec;
    return {
      ...spec,
      id: id ?? defId,
      size: size ?? defSize,
      minSize: minSize ?? defMinSize,
      contentsStage:
        contentsStage !== undefined ? contentsStage : defContentsStage,
    };
  }

  const gSpec = spec as InternalGroupSchema;
  const {
    id,
    role,
    edgeSlot,
    contentsStage,
    size,
    minSize,
    children: rawChildren,
    activeViewId
  } = gSpec;
  const children = Array.isArray(rawChildren) ? rawChildren.slice() : [];
  return {
    ...gSpec,
    id: id ?? defId,
    role: role ?? defRole,
    edgeSlot: edgeSlot !== undefined ? edgeSlot : defEdgeSlot,
    contentsStage:
      contentsStage !== undefined ? contentsStage : defContentsStage,
    size: size ?? defSize,
    minSize: minSize ?? defMinSize,
    children,
    activeViewId:
      activeViewId !== undefined ? activeViewId : children[0] || null,
  };
}

function buildBottomRowNode(
  leftSpec: InternalGroupSchema | undefined,
  rightSpec: InternalGroupSchema | undefined,
  rowSize: number
): InternalNodeSchema | null {
  const hasLeft = hasZoneValueContent(leftSpec);
  const hasRight = hasZoneValueContent(rightSpec);
  if (!hasLeft && !hasRight) return null;

  if (hasLeft && hasRight) {
    return {
      type: 'row',
      id: 'split-bottom',
      size: rowSize,
      minSize: 120,
      children: [
        buildZoneNodeSchema(leftSpec, {
          id: 'group-bottom-left',
          role: 'tool',
          edgeSlot: 'bottom-left',
          size: 500,
          minSize: 120,
        }),
        buildZoneNodeSchema(rightSpec, {
          id: 'group-bottom-right',
          role: 'tool',
          edgeSlot: 'bottom-right',
          size: 500,
          minSize: 120,
        }),
      ],
    };
  }

  if (hasLeft) {
    return buildZoneNodeSchema(leftSpec, {
      id: 'group-bottom-left',
      role: 'tool',
      edgeSlot: 'bottom-left',
      size: rowSize,
      minSize: 120,
    });
  }

  return buildZoneNodeSchema(rightSpec, {
    id: 'group-bottom-right',
    role: 'tool',
    edgeSlot: 'bottom-right',
    size: rowSize,
    minSize: 120,
  });
}

/**
 * Expands a flat {@link RedDokiaZoneLayoutShorthand} object (`{ contents, leftTopEdgeBar, leftBottomEdgeBar, rightTopEdgeBar, rightBottomEdgeBar, bottomLeftEdgeBar, bottomRightEdgeBar }`) into a standard `RedDokiaSplitSchema` tree.
 * @ko 평면 영역 스키마 객체(`{ contents, leftTopEdgeBar, leftBottomEdgeBar, rightTopEdgeBar, rightBottomEdgeBar, bottomLeftEdgeBar, bottomRightEdgeBar }`)를 표준 `RedDokiaSplitSchema` 트리로 확장합니다.
 */
export function expandZoneLayoutShorthand(
  zone: RedDokiaZoneLayoutShorthand
): RedDokiaSplitSchema {
  const {
    leftTopEdgeBar,
    leftBottomEdgeBar,
    rightTopEdgeBar,
    rightBottomEdgeBar,
    bottomLeftEdgeBar,
    bottomRightEdgeBar,
    contents
  } = zone;
  const leftEdgeTopSpec = toEdgeBarSpec(leftTopEdgeBar);
  const leftEdgeBottomSpec = toEdgeBarSpec(leftBottomEdgeBar);
  const rightEdgeTopSpec = toEdgeBarSpec(rightTopEdgeBar);
  const rightEdgeBottomSpec = toEdgeBarSpec(rightBottomEdgeBar);
  const bottomLeftEdgeSpec = toEdgeBarSpec(bottomLeftEdgeBar);
  const bottomRightEdgeSpec = toEdgeBarSpec(bottomRightEdgeBar);

  const hasLeftEdge =
    hasZoneValueContent(leftEdgeTopSpec) ||
    hasZoneValueContent(leftEdgeBottomSpec);
  const hasRightEdge =
    hasZoneValueContent(rightEdgeTopSpec) ||
    hasZoneValueContent(rightEdgeBottomSpec);
  const hasBottom =
    hasZoneValueContent(bottomLeftEdgeSpec) ||
    hasZoneValueContent(bottomRightEdgeSpec);
  const hasAnyEdgeZone = hasLeftEdge || hasRightEdge || hasBottom;
  const omitContents = contents === undefined && hasAnyEdgeZone;

  const leftEdgeSize = hasLeftEdge
    ? (extractZoneExplicitSize(leftEdgeTopSpec) ??
      extractZoneExplicitSize(leftEdgeBottomSpec) ??
      (omitContents ? 500 : 240))
    : 0;
  const rightEdgeSize = hasRightEdge
    ? (extractZoneExplicitSize(rightEdgeTopSpec) ??
      extractZoneExplicitSize(rightEdgeBottomSpec) ??
      (omitContents ? 500 : 240))
    : 0;

  const totalSideSize = leftEdgeSize + rightEdgeSize;
  const explicitContentsSize = extractZoneExplicitSize(contents);
  const contentsSize =
    explicitContentsSize ?? Math.max(200, 1000 - totalSideSize);

  const rootChildren: InternalNodeSchema[] = [];

  const leftEdgeNode = buildSideColumnNode(leftEdgeTopSpec, leftEdgeBottomSpec, {
    splitId: 'split-left',
    topId: 'group-left-top',
    bottomId: 'group-left-bottom',
    topSlot: 'left-top',
    bottomSlot: 'left-bottom',
    colSize: leftEdgeSize,
  });
  if (leftEdgeNode) rootChildren.push(leftEdgeNode);

  if (!omitContents) {
    rootChildren.push(
      buildZoneNodeSchema(contents, {
        id: 'group-editor-1',
        role: 'document',
        contentsStage: true,
        size: contentsSize,
      })
    );
  }

  const rightEdgeNode = buildSideColumnNode(
    rightEdgeTopSpec,
    rightEdgeBottomSpec,
    {
      splitId: 'split-right',
      topId: 'group-right-top',
      bottomId: 'group-right-bottom',
      topSlot: 'right-top',
      bottomSlot: 'right-bottom',
      colSize: rightEdgeSize,
    }
  );
  if (rightEdgeNode) rootChildren.push(rightEdgeNode);

  if (hasBottom) {
    const bottomSize =
      extractZoneExplicitSize(bottomLeftEdgeSpec) ??
      extractZoneExplicitSize(bottomRightEdgeSpec) ??
      (rootChildren.length === 0 ? 1000 : 280);
    const bottomNode = buildBottomRowNode(
      bottomLeftEdgeSpec,
      bottomRightEdgeSpec,
      bottomSize
    )!;

    if (rootChildren.length === 0) {
      return {
        type: 'col',
        id: 'root-split',
        children: [bottomNode],
      } as RedDokiaSplitSchema;
    }

    const topRowSize = Math.max(200, 1000 - bottomSize);
    const topRowNode: InternalNodeSchema =
      rootChildren.length === 1
        ? {
            ...(rootChildren[0] as Exclude<InternalNodeSchema, string[]>),
            size: topRowSize,
          }
        : {
            type: 'row',
            id: 'split-main-row',
            contentsStage: !omitContents,
            size: topRowSize,
            children: rootChildren,
          };

    return {
      type: 'col',
      id: 'root-split',
      children: [topRowNode, bottomNode],
    } as RedDokiaSplitSchema;
  }

  if (
    rootChildren.length === 1 &&
    isSplitSchemaNode(rootChildren[0])
  ) {
    return {
      ...rootChildren[0],
      id: 'root-split',
    } as RedDokiaSplitSchema;
  }

  return {
    type: 'row',
    id: 'root-split',
    children: rootChildren,
  } as RedDokiaSplitSchema;
}

/**
 * Compiles a declarative `RedDokiaLayoutSchema` tree into a normalized runtime `SplitNode` hierarchy.
 * @ko 선언적 `RedDokiaLayoutSchema` 트리를 런타임 실행용 `SplitNode` 계층으로 컴파일합니다.
 *
 * @remarks
 * Assigns deterministic IDs, resolves shorthand `row`/`col` split orientations, and guarantees at least one protected contents-stage document group exists.
 * @ko @remarks
 * 결정론적 ID를 부여하고 `row`/`col` 분할 축 단축 표기를 해석하며, 최소 하나의 보호된 본문(contents) 문서 그룹(`isContentsRootGroup`)이 존재하도록 보장합니다.
 *
 * @param schema - Declarative root layout schema definition.
 * @ko @param schema - 선언적 루트 레이아웃 스키마 정의.
 * @returns Compiled runtime root split node.
 * @ko @returns 컴파일된 런타임 루트 분할 노드.
 */
export function compileLayoutSchema(schema: RedDokiaLayoutSchema): SplitNode {
  const resolvedSchema: InternalSplitSchema =
    schema &&
    typeof schema === 'object' &&
    (('type' in schema && (schema.type === 'row' || schema.type === 'col')) ||
      ('children' in schema && Array.isArray(schema.children)))
      ? (schema as InternalSplitSchema)
      : (expandZoneLayoutShorthand(
          (schema || {}) as RedDokiaZoneLayoutShorthand
        ) as InternalSplitSchema);

  let splitSeq = 0;
  let groupSeq = 0;
  let assignedContentsRoot = false;
  let assignedDefaultEditorId = false;

  function hasExplicitContentsGroupNode(
    rawNode: InternalNodeSchema
  ): boolean {
    if (Array.isArray(rawNode) || !rawNode || typeof rawNode !== 'object') {
      return false;
    }
    if (isSplitSchemaNode(rawNode)) {
      for (let i = 0; i < rawNode.children.length; i++) {
        if (hasExplicitContentsGroupNode(rawNode.children[i])) {
          return true;
        }
      }
      return false;
    }
    return Boolean(rawNode.contentsStage);
  }

  const hasExplicitContentsGroup = hasExplicitContentsGroupNode(resolvedSchema);

  function compileNode(
    rawNode: InternalNodeSchema,
    inContentsStage: boolean,
    isRoot: boolean
  ): LayoutNode {
    const node: Exclude<InternalNodeSchema, string[]> = Array.isArray(
      rawNode
    )
      ? { children: rawNode }
      : rawNode;

    if (isSplitSchemaNode(node)) {
      splitSeq += 1;
      const orientation: LayoutOrientation =
        node.type === 'col' ? 'vertical' : 'horizontal';
      const isContents = Boolean(node.contentsStage);
      const nextInContents = inContentsStage || isContents;
      const size = node.size ?? (isRoot || isContents ? 1000 : 500);
      const id =
        node.id ||
        (isRoot
          ? 'root-split'
          : isContents
            ? 'split-editors'
            : `split-${splitSeq}`);

      const compiledChildren: LayoutNode[] = new Array(node.children.length);
      for (let i = 0; i < node.children.length; i++) {
        compiledChildren[i] = compileNode(
          node.children[i],
          nextInContents,
          false
        );
      }

      return {
        id,
        type: 'split',
        orientation,
        size,
        cachedSize: size,
        collapsed: node.collapsed ?? false,
        isContentsStage: isContents || undefined,
        constraints: {
          minSize: node.minSize ?? (isContents ? 180 : 120),
          maxSize: node.maxSize,
          minWidth: node.minWidth,
          maxWidth: node.maxWidth,
          minHeight: node.minHeight,
          maxHeight: node.maxHeight,
          snap: node.snap ?? false,
          fixed: node.fixed ?? false
        },
        children: compiledChildren
      };
    }

    const g = node;
    groupSeq += 1;
    const isEdge = Boolean(g.edgeSlot);
    const isContentsRoot =
      Boolean(g.contentsStage) ||
      (!hasExplicitContentsGroup &&
        inContentsStage &&
        !isEdge &&
        !assignedContentsRoot);

    if (isContentsRoot) {
      assignedContentsRoot = true;
    }

    const size =
      g.size ?? (isEdge ? 240 : 500);
    let id = g.id;
    if (!id) {
      if (isContentsRoot && !assignedDefaultEditorId) {
        assignedDefaultEditorId = true;
        id = 'group-editor-1';
      } else if (g.edgeSlot) {
        id = `group-${g.edgeSlot}`;
      } else {
        id = `group-${groupSeq}`;
      }
    }
    const views = Array.isArray(g.children) ? g.children.slice() : [];
    const activeViewId =
      g.activeViewId !== undefined
        ? g.activeViewId
        : views[0] ?? null;

    return {
      id,
      type: 'group',
      size,
      cachedSize: size,
      collapsed: g.collapsed ?? false,
      role: g.role ?? (isEdge ? 'tool' : 'document'),
      isContentsRootGroup: isContentsRoot || undefined,
      emptyBehavior: isContentsRoot ? 'keep' : 'prune',
      edgeSlot: g.edgeSlot,
      edgeBar: g.edgeBar || g.drawer || undefined,
      drawer: g.drawer || undefined,
      constraints: {
        minSize: g.minSize ?? (isContentsRoot ? 180 : 120),
        maxSize: g.maxSize,
        minWidth: g.minWidth,
        maxWidth: g.maxWidth,
        minHeight: g.minHeight,
        maxHeight: g.maxHeight,
        snap: g.snap ?? false,
        fixed: g.fixed ?? false
      },
      views,
      activeViewId,
      showHeader: g.showHeader,
      locked: g.locked
    };
  }

  const root = compileNode(resolvedSchema, false, true) as SplitNode;

  // Promote the first non-edge document group when explicit SplitSchema omits contentsStage flags
  if (!assignedContentsRoot) {
    function markFirstDocGroup(node: LayoutNode): boolean {
      if (node.type === 'group' && !node.edgeSlot) {
        node.isContentsRootGroup = true;
        node.emptyBehavior = 'keep';
        if (!node.id || node.id === 'group-1') node.id = 'group-editor-1';
        return true;
      }
      if (node.type === 'split') {
        for (let i = 0; i < node.children.length; i++) {
          if (markFirstDocGroup(node.children[i])) {
            if (node.children[i].type === 'group') {
              node.isContentsStage = true;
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

/**
 * Resolves a group identifier or zone alias (`'contents'`, `'leftTopEdgeBar'`, `'leftBottomEdgeBar'`, `'rightTopEdgeBar'`, `'rightBottomEdgeBar'`, `'bottomLeftEdgeBar'`, `'bottomRightEdgeBar'`) to an actual `GroupNode.id` in `root`.
 * @ko 그룹 ID 또는 영역 별칭(`'contents'`, `'leftTopEdgeBar'`, `'leftBottomEdgeBar'`, `'rightTopEdgeBar'`, `'rightBottomEdgeBar'`, `'bottomLeftEdgeBar'`, `'bottomRightEdgeBar'`)을 트리 내 실제 `GroupNode.id`로 해석합니다.
 */
export function resolveGroupIdInTree(
  root: LayoutNode,
  groupIdOrAlias: string
): string {
  if (!groupIdOrAlias) return groupIdOrAlias;

  let exactMatch = false;
  let contentsGroup: GroupNode | null = null;
  let leftTopEdgeBarGroup: GroupNode | null = null;
  let leftBottomEdgeBarGroup: GroupNode | null = null;
  let rightTopEdgeBarGroup: GroupNode | null = null;
  let rightBottomEdgeBarGroup: GroupNode | null = null;
  let bottomLeftEdgeBarGroup: GroupNode | null = null;
  let bottomRightEdgeBarGroup: GroupNode | null = null;
  const allGroups: GroupNode[] = [];

  function scan(n: LayoutNode) {
    if (n.type === 'group') {
      allGroups.push(n);
      if (n.id === groupIdOrAlias) exactMatch = true;
      if (n.isContentsRootGroup && !contentsGroup) contentsGroup = n;
      if (n.edgeSlot === 'left-top' && !leftTopEdgeBarGroup)
        leftTopEdgeBarGroup = n;
      else if (n.edgeSlot === 'left-bottom' && !leftBottomEdgeBarGroup)
        leftBottomEdgeBarGroup = n;
      else if (n.edgeSlot === 'right-top' && !rightTopEdgeBarGroup)
        rightTopEdgeBarGroup = n;
      else if (n.edgeSlot === 'right-bottom' && !rightBottomEdgeBarGroup)
        rightBottomEdgeBarGroup = n;
      else if (n.edgeSlot === 'bottom-left' && !bottomLeftEdgeBarGroup)
        bottomLeftEdgeBarGroup = n;
      else if (n.edgeSlot === 'bottom-right' && !bottomRightEdgeBarGroup)
        bottomRightEdgeBarGroup = n;
    } else {
      for (let i = 0; i < n.children.length; i++) {
        scan(n.children[i]);
      }
    }
  }

  scan(root);
  if (exactMatch) return groupIdOrAlias;

  switch (groupIdOrAlias) {
    case 'leftTopEdgeBar':
      return (leftTopEdgeBarGroup as GroupNode | null)?.id ?? groupIdOrAlias;
    case 'leftBottomEdgeBar':
      return (leftBottomEdgeBarGroup as GroupNode | null)?.id ?? groupIdOrAlias;
    case 'contents':
      return (
        (contentsGroup as GroupNode | null)?.id ??
        allGroups[0]?.id ??
        groupIdOrAlias
      );
    case 'rightTopEdgeBar':
      return (rightTopEdgeBarGroup as GroupNode | null)?.id ?? groupIdOrAlias;
    case 'rightBottomEdgeBar':
      return (rightBottomEdgeBarGroup as GroupNode | null)?.id ?? groupIdOrAlias;
    case 'bottomLeftEdgeBar':
      return (bottomLeftEdgeBarGroup as GroupNode | null)?.id ?? groupIdOrAlias;
    case 'bottomRightEdgeBar':
      return (bottomRightEdgeBarGroup as GroupNode | null)?.id ?? groupIdOrAlias;
    default:
      return groupIdOrAlias;
  }
}

/**
 * Deeply clones a layout tree node and its descendant splits, constraints, and view ID arrays.
 * @ko 레이아웃 트리 노드와 하위 분할 구조, 제약 조건 및 뷰 ID 배열을 깊은 복제합니다.
 *
 * @param node - Source split or group node to clone.
 * @ko @param node - 복제할 원본 분할 또는 그룹 노드.
 * @returns Isolated structural copy of `node`.
 * @ko @returns 원본과 참조가 분리된 `node`의 구조적 사본.
 */
export function cloneLayoutTree<T extends LayoutNode>(node: T): T {
  if (node.type === 'group') {
    const { constraints, views } = node;
    return {
      ...node,
      constraints: constraints ? { ...constraints } : undefined,
      views: views.slice()
    } as T;
  }
  const { constraints, children } = node;
  const clonedChildren: LayoutNode[] = new Array(children.length);
  for (let i = 0; i < children.length; i++) {
    clonedChildren[i] = cloneLayoutTree(children[i]);
  }
  return {
    ...node,
    constraints: constraints ? { ...constraints } : undefined,
    children: clonedChildren
  } as T;
}

/**
 * Checks whether a layout node and its entire subtree occupy zero tiled grid space.
 * @ko 레이아웃 노드와 그 하위 서브트리 전체가 타일 그리드 공간을 차지하지 않는 접힘 상태인지 확인합니다.
 *
 * @remarks
 * Protected center-stage nodes never report as collapsed, whereas edge-slot groups configured as overlay drawers report collapsed to release tiled grid space.
 * @ko @remarks
 * 보호된 중앙 영역 노드는 절대 접힘으로 판정되지 않으며, 오버레이 드로어 모드로 동작하는 가장자리 슬롯 그룹은 타일 그리드 공간을 비우기 위해 접힘으로 간주됩니다.
 *
 * @param node - Layout node to inspect.
 * @ko @param node - 검사할 레이아웃 노드.
 * @param edgeDrawerSlots - Optional map of edge slots currently rendered as overlay drawers.
 * @ko @param edgeDrawerSlots - 현재 오버레이 드로어로 렌더링 중인 가장자리 슬롯 맵.
 * @returns `true` if the node contributes zero tiled span; otherwise `false`.
 * @ko @returns 노드가 타일 그리드에서 공간을 차지하지 않으면 `true`, 아니면 `false`.
 */
export function isSubtreeCollapsed(
  node: LayoutNode | null | undefined,
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>
): boolean {
  if (!node) return true;
  if (node.type === 'split') {
    if (node.isContentsStage) return false;
    if (node.collapsed) return true;
    const children = node.children;
    for (let i = 0; i < children.length; i++) {
      if (!isSubtreeCollapsed(children[i], edgeDrawerSlots)) return false;
    }
    return true;
  }
  if (node.isContentsRootGroup) return false;
  if (node.edgeSlot && edgeDrawerSlots?.[node.edgeSlot]) return true;
  if (node.collapsed) return true;
  return Boolean(node.edgeSlot && node.views.length === 0);
}

/**
 * Computes the effective minimum pixel size of a node along `parentOrientation`, aggregating active child and view constraints.
 * @ko 부모 분할 축(`parentOrientation`) 기준에서 하위 노드 및 활성 뷰 제약을 종합한 유효 최소 픽셀 크기를 계산합니다.
 *
 * @param node - Target split or group node.
 * @ko @param node - 대상 분할 또는 그룹 노드.
 * @param parentOrientation - Axis along which the minimum span is measured.
 * @ko @param parentOrientation - 최소 크기를 측정할 기준 축 방향.
 * @param viewsMap - Optional view registry used to inspect the active view's `minWidth`/`minHeight`.
 * @ko @param viewsMap - 활성 뷰의 `minWidth`/`minHeight` 제약을 조회할 선택적 뷰 명세 맵.
 * @param edgeDrawerSlots - Optional map of edge slots acting as overlay drawers.
 * @ko @param edgeDrawerSlots - 오버레이 드로어로 동작 중인 가장자리 슬롯 맵.
 * @returns Effective minimum size in pixels.
 * @ko @returns 계산된 유효 최소 크기 (px).
 */
export function getEffectiveMinSize(
  node: LayoutNode,
  parentOrientation: 'horizontal' | 'vertical',
  viewsMap?: Record<string, RedDokiaViewSchema>,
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
 * Computes the effective maximum pixel size of a node along `parentOrientation`, clamped at or above its effective minimum size.
 * @ko 부모 분할 축(`parentOrientation`) 기준의 유효 최대 픽셀 크기를 계산하며, 유효 최소 크기 이상으로 보정합니다.
 *
 * @param node - Target split or group node.
 * @ko @param node - 대상 분할 또는 그룹 노드.
 * @param parentOrientation - Axis along which the maximum span is measured.
 * @ko @param parentOrientation - 최대 크기를 측정할 기준 축 방향.
 * @param viewsMap - Optional view registry used to inspect the active view's `maxWidth`/`maxHeight`.
 * @ko @param viewsMap - 활성 뷰의 `maxWidth`/`maxHeight` 제약을 조회할 선택적 뷰 명세 맵.
 * @param edgeDrawerSlots - Optional map of edge slots acting as overlay drawers.
 * @ko @param edgeDrawerSlots - 오버레이 드로어로 동작 중인 가장자리 슬롯 맵.
 * @returns Effective maximum size in pixels.
 * @ko @returns 계산된 유효 최대 크기 (px).
 */
export function getEffectiveMaxSize(
  node: LayoutNode,
  parentOrientation: 'horizontal' | 'vertical',
  viewsMap?: Record<string, RedDokiaViewSchema>,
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

/**
 * Creates a minimal fallback workbench tree containing a protected contents document stage.
 * @ko 보호된 본문(contents) 문서 영역을 포함하는 최소 구성의 기본 폴백 레이아웃 트리를 생성합니다.
 *
 * @returns Normalized fallback root split node.
 * @ko @returns 정규화된 기본 폴백 루트 분할 노드.
 */
export function createFallbackContentsTree(): SplitNode {
  return {
    id: 'root-split',
    type: 'split',
    orientation: 'horizontal',
    size: 1000,
    children: [
      {
        id: 'split-contents',
        type: 'split',
        orientation: 'vertical',
        size: 1000,
        constraints: { minSize: 280, snap: false },
        children: [
          {
            id: 'split-editors',
            type: 'split',
            orientation: 'horizontal',
            size: 1000,
            isContentsStage: true,
            constraints: { minSize: 180, snap: false },
            children: [
              {
                id: 'group-editor-1',
                type: 'group',
                size: 1000,
                cachedSize: 1000,
                collapsed: false,
                role: 'document',
                isContentsRootGroup: true,
                emptyBehavior: 'keep',
                constraints: { minSize: 180, snap: false },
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

/**
 * Normalizes a layout tree by pruning empty disposable groups, flattening collinear nested splits, and preserving the contents stage.
 * @ko 빈 임시 그룹을 제거하고 동일 축 중첩 분할을 평탄화하며 보호된 본문(contents) 스테이지 불변식을 유지하도록 트리를 정규화합니다.
 *
 * @param node - Candidate layout node to normalize.
 * @ko @param node - 정규화할 대상 레이아웃 노드.
 * @param isRoot - Whether `node` is the top-level root split.
 * @ko @param isRoot - `node`가 최상위 루트 분할 노드인지 여부.
 * @param fallbackFactory - Factory invoked when all root children are pruned.
 * @ko @param fallbackFactory - 루트의 모든 자식이 제거되었을 때 호출할 폴백 트리 생성 함수.
 * @returns Normalized layout node, or `null` when a non-root branch is pruned.
 * @ko @returns 정규화된 레이아웃 노드, 또는 비루트 브랜치가 제거된 경우 `null`.
 */
function hasNonEdgeViewsInTree(
  node: LayoutNode,
  excludeGroupId?: string,
  nonClosableViewIds?: ReadonlySet<string>
): boolean {
  if (node.type === 'group') {
    if (excludeGroupId && node.id === excludeGroupId) return false;
    if (node.edgeSlot || node.locked || node.showHeader === false) {
      return false;
    }
    if (node.views.length === 0) return false;
    if (nonClosableViewIds && nonClosableViewIds.size > 0) {
      return node.views.some((vid) => !nonClosableViewIds.has(vid));
    }
    return true;
  }
  for (let i = 0; i < node.children.length; i++) {
    if (
      hasNonEdgeViewsInTree(
        node.children[i],
        excludeGroupId,
        nonClosableViewIds
      )
    ) {
      return true;
    }
  }
  return false;
}

function hasContentsRootInSubtree(node: LayoutNode): boolean {
  if (node.type === 'group') {
    return Boolean(node.isContentsRootGroup);
  }
  for (let i = 0; i < node.children.length; i++) {
    if (hasContentsRootInSubtree(node.children[i])) return true;
  }
  return false;
}

function promoteFirstContentsCandidate(
  node: LayoutNode,
  allowEdgeGroup = false,
  nonClosableViewIds?: ReadonlySet<string>
): boolean {
  if (node.type === 'group') {
    const isOnlyNonClosable =
      Boolean(nonClosableViewIds && nonClosableViewIds.size > 0) &&
      node.views.length > 0 &&
      node.views.every((vid) => nonClosableViewIds!.has(vid));
    if (
      (allowEdgeGroup || !node.edgeSlot) &&
      !node.edgeBar &&
      !node.drawer &&
      !node.locked &&
      node.showHeader !== false &&
      !isOnlyNonClosable
    ) {
      node.isContentsRootGroup = true;
      node.emptyBehavior = 'keep';
      node.collapsed = false;
      return true;
    }
    return false;
  }
  for (let i = 0; i < node.children.length; i++) {
    if (
      promoteFirstContentsCandidate(
        node.children[i],
        allowEdgeGroup,
        nonClosableViewIds
      )
    ) {
      return true;
    }
  }
  return false;
}

function deduplicateContentsRootGroups(node: LayoutNode): void {
  const roots: GroupNode[] = [];
  const collect = (n: LayoutNode) => {
    if (n.type === 'group') {
      if (n.isContentsRootGroup) roots.push(n);
    } else {
      for (let i = 0; i < n.children.length; i++) {
        collect(n.children[i]);
      }
    }
  };
  collect(node);
  if (roots.length <= 1) return;
  const preferred =
    roots.find((g) => g.views.length === 0) || roots[roots.length - 1];
  for (let i = 0; i < roots.length; i++) {
    if (roots[i] !== preferred) {
      roots[i].isContentsRootGroup = undefined;
      if (!roots[i].edgeSlot) {
        roots[i].emptyBehavior = 'prune';
      }
    }
  }
}

export function normalizeTree(
  node: LayoutNode | null | undefined,
  isRoot = true,
  fallbackFactory: () => SplitNode = createFallbackContentsTree,
  rootContext?: { hasOtherNonEdgeViews: (groupId: string) => boolean },
  nonClosableViewIds?: ReadonlySet<string>
): LayoutNode | null {
  if (!node) return null;

  const hadContentsRootInitially = isRoot ? hasContentsRootInSubtree(node) : false;
  const ctx =
    rootContext ||
    (isRoot
      ? {
          hasOtherNonEdgeViews: (gid: string) =>
            hasNonEdgeViewsInTree(node, gid, nonClosableViewIds),
        }
      : undefined);

  if (node.type === 'group') {
    const isNormalUnlockedDocGroup =
      !node.edgeSlot &&
      !node.edgeBar &&
      !node.drawer &&
      !node.locked &&
      node.showHeader !== false;

    if (node.views.length === 0) {
      if (node.edgeSlot) {
        if (node.emptyBehavior === 'prune' && !isRoot) {
          return null;
        }
        return { ...node, collapsed: true, activeViewId: null };
      }
      if (isNormalUnlockedDocGroup) {
        if (!isRoot && Boolean(ctx?.hasOtherNonEdgeViews(node.id))) {
          return null;
        }
        return {
          ...node,
          isContentsRootGroup: true,
          collapsed: false,
          emptyBehavior: 'keep',
          activeViewId: null
        };
      }
      if (node.emptyBehavior === 'prune' && !isRoot) {
        return null;
      }
    }

    const validActive =
      node.activeViewId && node.views.includes(node.activeViewId)
        ? node.activeViewId
        : node.views[0] || null;
    if (node.isContentsRootGroup) {
      return {
        ...node,
        collapsed: false,
        emptyBehavior: 'keep',
        activeViewId: validActive
      };
    }
    return { ...node, activeViewId: validActive };
  }

  const isProtectedSplit =
    node.id === 'split-contents' ||
    Boolean(node.isContentsStage);

  const nextChildren: LayoutNode[] = [];
  for (let i = 0; i < node.children.length; i++) {
    const child = normalizeTree(
      node.children[i],
      false,
      fallbackFactory,
      ctx,
      nonClosableViewIds
    );
    if (!child) continue;
    if (
      child.type === 'split' &&
      child.orientation === node.orientation &&
      !child.isContentsStage
    ) {
      for (let j = 0; j < child.children.length; j++) {
        nextChildren.push(child.children[j]);
      }
    } else {
      nextChildren.push(child);
    }
  }

  // Preserve Protected ContentsStage even when all document tabs are closed
  if (node.isContentsStage) {
    if (nextChildren.length === 0) {
      nextChildren.push({
        id: 'group-editor-1',
        type: 'group',
        size: 500,
        cachedSize: 500,
        collapsed: false,
        role: 'document',
        isContentsRootGroup: true,
        emptyBehavior: 'keep',
        constraints: { minSize: 150, snap: false },
        views: [],
        activeViewId: null
      });
    } else if (!hasContentsRootInSubtree({ ...node, children: nextChildren })) {
      for (let i = 0; i < nextChildren.length; i++) {
        if (
          promoteFirstContentsCandidate(
            nextChildren[i],
            false,
            nonClosableViewIds
          )
        ) {
          break;
        }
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
  let resultSplit: SplitNode = { ...node, children: nextChildren };
  if (isRoot && nextChildren.length === 1 && nextChildren[0].type === 'split') {
    resultSplit = {
      ...nextChildren[0],
      id: node.id,
      size: 1000,
      collapsed: false,
    };
  }
  if (isRoot && hadContentsRootInitially && !hasContentsRootInSubtree(resultSplit)) {
    if (!promoteFirstContentsCandidate(resultSplit, false, nonClosableViewIds)) {
      if (!promoteFirstContentsCandidate(resultSplit, false)) {
        promoteFirstContentsCandidate(resultSplit, true);
      }
    }
  }
  if (isRoot) {
    deduplicateContentsRootGroups(resultSplit);
  }
  return resultSplit;
}

/**
 * Toggles the collapsed state of a target split or group node while caching and restoring its previous size.
 * @ko 대상 분할 또는 그룹 노드의 접힘 상태를 토글하며 이전 크기를 캐시하거나 복원합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param targetId - Identifier of the split or group node to toggle.
 * @ko @param targetId - 접힘 상태를 전환할 분할 또는 그룹 노드의 ID.
 * @returns Cloned root split node with the updated collapse state.
 * @ko @returns 접힘 상태가 갱신된 복제 루트 분할 노드.
 */
export function toggleNodeCollapseInTree(root: SplitNode, targetId: string): SplitNode {
  const grpResolved = resolveGroupIdInTree(root, targetId);
  const resolvedTargetId =
    grpResolved !== targetId
      ? grpResolved
      : targetId === 'root'
        ? root.id
        : targetId;
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode, parentSplit: SplitNode | null = null): boolean {
    if (node.id === resolvedTargetId) {
      if (
        (node.type === 'group' && node.isContentsRootGroup) ||
        (node.type === 'split' && node.isContentsStage)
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

/**
 * Toggles the collapsed state of the group assigned to a specific `EdgeSlot`.
 * @ko 지정된 가장자리 슬롯(`EdgeSlot`)에 할당된 그룹의 접힘 상태를 토글합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param slot - Target edge slot identifier.
 * @ko @param slot - 토글할 대상 가장자리 슬롯 식별자.
 * @returns Updated root split node, or `root` unchanged if the slot is absent.
 * @ko @returns 갱신된 루트 분할 노드, 또는 해당 슬롯 그룹이 없으면 원본 `root`.
 */
export function toggleEdgeSlotInTree(root: SplitNode, slot: EdgeSlot): SplitNode {
  const scanned = scanEdgeGroups(root);
  const slotMap: Record<EdgeSlot, GroupNode | null> = {
    'left-top': scanned.leftTopEdgeBar,
    'left-bottom': scanned.leftBottomEdgeBar,
    'right-top': scanned.rightTopEdgeBar,
    'right-bottom': scanned.rightBottomEdgeBar,
    'bottom-left': scanned.bottomLeftEdgeBar,
    'bottom-right': scanned.bottomRightEdgeBar,
  };
  const target = slotMap[slot];
  if (!target) return root;
  return toggleNodeCollapseInTree(root, target.id);
}

/**
 * Activates a view inside an edge group, or collapses the group when clicking the already active visible view.
 * @ko 가장자리 그룹 내 특정 뷰를 활성화하거나, 이미 표시 중인 활성 뷰를 다시 선택했을 때 그룹을 접습니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param groupId - Target edge group identifier.
 * @ko @param groupId - 대상 가장자리 그룹 ID.
 * @param viewId - View identifier clicked in the activity bar.
 * @ko @param viewId - 액티비티 바에서 선택된 뷰 ID.
 * @returns Cloned root split node reflecting the activated or collapsed edge group.
 * @ko @returns 활성화 또는 접힘 처리가 반영된 복제 루트 분할 노드.
 */
export function activateOrToggleEdgeViewInTree(
  root: SplitNode,
  groupId: string,
  viewId: string
): SplitNode {
  const resolvedGroupId = resolveGroupIdInTree(root, groupId);
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode, parentSplit: SplitNode | null = null): boolean {
    if (node.type === 'group' && node.id === resolvedGroupId) {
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
        if (!node.isContentsRootGroup) {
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

/**
 * Opens or focuses a view inside an existing group, a preferred target group, or the primary document group.
 * @ko 뷰가 이미 열려 있으면 포커스하고, 없으면 선호 그룹 또는 기본 문서 그룹에 추가하여 활성화합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param viewId - Identifier of the view to open or focus.
 * @ko @param viewId - 열거나 포커스할 뷰 ID.
 * @param fallbackFactory - Optional fallback root tree factory used during normalization.
 * @ko @param fallbackFactory - 정규화 시 사용할 선택적 폴백 루트 트리 팩토리.
 * @param preferredGroupId - Optional preferred destination group ID.
 * @ko @param preferredGroupId - 우선 배치할 대상 그룹 ID.
 * @param replacePreviewViewIds - Optional set of transient preview view IDs eligible for in-place replacement.
 * @ko @param replacePreviewViewIds - 제자리 교체 대상인 임시 프리뷰 뷰 ID 집합.
 * @returns Updated root grid, resolved active group ID, and any replaced preview view ID.
 * @ko @returns 갱신된 루트 그리드, 활성화된 그룹 ID 및 교체된 프리뷰 뷰 ID 결과 객체.
 */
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
  const resolvedPreferredGroupId = preferredGroupId
    ? resolveGroupIdInTree(root, preferredGroupId)
    : undefined;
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
      if (resolvedPreferredGroupId && node.id === resolvedPreferredGroupId) {
        preferredGroup = node;
        preferredParent = parent;
      }
      if ((node.isContentsRootGroup || node.role === 'document') && !targetDocGroup) {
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
 * Selects the next active view ID from `remainingViews` using most-recently-used (MRU) priority with positional fallback.
 * @ko 남은 뷰 목록(`remainingViews`)에서 최근 사용 이력(MRU)을 우선 적용하고 없으면 인접 인덱스로 다음 활성 뷰를 결정합니다.
 *
 * @param remainingViews - Remaining view IDs in the group after closing tab(s).
 * @ko @param remainingViews - 탭 닫기 이후 그룹에 남아 있는 뷰 ID 배열.
 * @param fallbackIdx - Positional index fallback when no MRU match exists.
 * @ko @param fallbackIdx - MRU 일치 항목이 없을 때 사용할 기준 인덱스.
 * @param mruViewIds - Optional MRU-ordered view ID list (most recent first).
 * @ko @param mruViewIds - 최신순으로 정렬된 선택적 MRU 뷰 ID 목록.
 * @returns Resolved next active view ID, or `null` when no views remain.
 * @ko @returns 결정된 다음 활성 뷰 ID, 또는 남은 뷰가 없으면 `null`.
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

/**
 * Removes a view by ID from whichever group hosts it, updating the active tab via MRU and normalizing the tree.
 * @ko 트리 내 그룹에서 지정된 뷰 ID를 닫고 MRU 기준으로 다음 활성 탭을 선택한 뒤 트리를 정규화합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param viewId - View identifier to close.
 * @ko @param viewId - 닫을 대상 뷰 ID.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @param mruViewIds - Optional MRU-ordered view ID list for next-tab selection.
 * @ko @param mruViewIds - 다음 활성 탭 결정에 사용할 선택적 MRU 뷰 ID 목록.
 * @returns Normalized root split node after removing `viewId`.
 * @ko @returns `viewId` 제거 및 정규화가 완료된 루트 분할 노드.
 */
export function closeViewByIdInTree(
  root: SplitNode,
  viewId: string,
  fallbackFactory?: () => SplitNode,
  mruViewIds?: readonly string[],
  nonClosableViewIds?: ReadonlySet<string>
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
  return (
    (normalizeTree(
      clone,
      true,
      fallbackFactory,
      undefined,
      nonClosableViewIds
    ) as SplitNode) || clone
  );
}

/**
 * Closes all views in a group except `keepViewId` and any protected (e.g. pinned) views.
 * @ko 지정된 그룹에서 `keepViewId`와 보호된(고정된) 뷰를 제외한 나머지 탭을 모두 닫습니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param groupId - Target group identifier.
 * @ko @param groupId - 대상 그룹 ID.
 * @param keepViewId - View identifier to keep open and active.
 * @ko @param keepViewId - 열린 상태로 유지하고 활성화할 기준 뷰 ID.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @param protectedViewIds - Optional set of pinned or non-closable view IDs to preserve.
 * @ko @param protectedViewIds - 닫지 않고 보존할 고정/보호 뷰 ID 집합.
 * @returns Normalized root split node.
 * @ko @returns 정규화된 루트 분할 노드.
 */
export function closeOtherViewsInGroupInTree(
  root: SplitNode,
  groupId: string,
  keepViewId: string,
  fallbackFactory?: () => SplitNode,
  protectedViewIds?: ReadonlySet<string>
): SplitNode {
  const resolvedGroupId = resolveGroupIdInTree(root, groupId);
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode): boolean {
    if (node.type === 'group' && node.id === resolvedGroupId) {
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
  return (
    (normalizeTree(
      clone,
      true,
      fallbackFactory,
      undefined,
      protectedViewIds
    ) as SplitNode) || clone
  );
}

/**
 * Closes all unprotected views positioned to the right of `pivotViewId` inside a group.
 * @ko 그룹 내에서 기준 탭(`pivotViewId`)의 오른쪽에 위치한 비보호 탭들을 모두 닫습니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param groupId - Target group identifier.
 * @ko @param groupId - 대상 그룹 ID.
 * @param pivotViewId - Reference view ID whose right-hand siblings are closed.
 * @ko @param pivotViewId - 우측 탭 닫기의 기준이 되는 피벗 뷰 ID.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @param protectedViewIds - Optional set of pinned or protected view IDs to preserve.
 * @ko @param protectedViewIds - 닫지 않고 보존할 고정/보호 뷰 ID 집합.
 * @param mruViewIds - Optional MRU-ordered view ID list for fallback active tab resolution.
 * @ko @param mruViewIds - 활성 탭 재선정에 사용할 선택적 MRU 뷰 ID 목록.
 * @returns Normalized root split node.
 * @ko @returns 정규화된 루트 분할 노드.
 */
export function closeViewsToRightInGroupInTree(
  root: SplitNode,
  groupId: string,
  pivotViewId: string,
  fallbackFactory?: () => SplitNode,
  protectedViewIds?: ReadonlySet<string>,
  mruViewIds?: readonly string[]
): SplitNode {
  const resolvedGroupId = resolveGroupIdInTree(root, groupId);
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode): boolean {
    if (node.type === 'group' && node.id === resolvedGroupId) {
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
  return (
    (normalizeTree(
      clone,
      true,
      fallbackFactory,
      undefined,
      protectedViewIds
    ) as SplitNode) || clone
  );
}

/**
 * Closes all clean (saved) views in a group while preserving dirty or pinned views listed in `keepViewIds`.
 * @ko 그룹 내에서 `keepViewIds`(수정됨 또는 고정됨)에 포함되지 않은 저장 완료 탭들을 모두 닫습니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param groupId - Target group identifier.
 * @ko @param groupId - 대상 그룹 ID.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @param keepViewIds - Optional set of dirty, pinned, or non-closable view IDs to retain.
 * @ko @param keepViewIds - 열린 상태로 유지할 수정됨/고정/닫기 불가 뷰 ID 집합.
 * @param mruViewIds - Optional MRU-ordered view ID list for next active view selection.
 * @ko @param mruViewIds - 다음 활성 뷰 선정에 사용할 선택적 MRU 뷰 ID 목록.
 * @returns Normalized root split node.
 * @ko @returns 정규화된 루트 분할 노드.
 */
export function closeSavedViewsInGroupInTree(
  root: SplitNode,
  groupId: string,
  fallbackFactory?: () => SplitNode,
  keepViewIds?: ReadonlySet<string>,
  mruViewIds?: readonly string[],
  nonClosableViewIds?: ReadonlySet<string>
): SplitNode {
  const resolvedGroupId = resolveGroupIdInTree(root, groupId);
  const clone = cloneLayoutTree(root);

  function walk(node: LayoutNode): boolean {
    if (node.type === 'group' && node.id === resolvedGroupId) {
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
  return (
    (normalizeTree(
      clone,
      true,
      fallbackFactory,
      undefined,
      nonClosableViewIds ?? keepViewIds
    ) as SplitNode) || clone
  );
}

/**
 * Closes all closable views in a group while retaining any `protectedViewIds`.
 * @ko 보호된 뷰(`protectedViewIds`)를 제외하고 그룹 내의 닫을 수 있는 모든 뷰를 닫습니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param groupId - Target group identifier.
 * @ko @param groupId - 대상 그룹 ID.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @param protectedViewIds - Optional set of protected view IDs to retain.
 * @ko @param protectedViewIds - 닫지 않고 유지할 보호 뷰 ID 집합.
 * @param mruViewIds - Optional MRU-ordered view ID list for fallback active view selection.
 * @ko @param mruViewIds - 남은 보호 탭 중 활성 뷰 선정에 사용할 선택적 MRU 뷰 ID 목록.
 * @returns Normalized root split node.
 * @ko @returns 정규화된 루트 분할 노드.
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
    mruViewIds,
    protectedViewIds
  );
}

/**
 * Docks a view into `targetGroupId` either as a center tab or by splitting the target group along `zone`.
 * @ko 뷰를 대상 그룹(`targetGroupId`)의 중앙 탭으로 병합하거나 지정된 `zone` 방향으로 그룹을 분할하여 도킹합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param viewId - View identifier being docked.
 * @ko @param viewId - 도킹할 뷰 ID.
 * @param targetGroupId - Destination group identifier.
 * @ko @param targetGroupId - 도킹 대상 그룹 ID.
 * @param zone - Drop zone relative to `targetGroupId` (`center`, `left`, `right`, `top`, `bottom`).
 * @ko @param zone - 대상 그룹 기준 드롭 영역 (`center`, `left`, `right`, `top`, `bottom`).
 * @param defaultRole - Role assigned when creating a new split group.
 * @ko @param defaultRole - 분할로 새 그룹 생성 시 부여할 기본 역할.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @returns Normalized root grid and the resulting active group ID.
 * @ko @returns 정규화된 루트 그리드와 도킹 결과 활성 그룹 ID.
 */
function removeViewFromTreeInPlace(node: LayoutNode, viewId: string): void {
  if (node.type === 'group') {
    const idx = node.views.indexOf(viewId);
    if (idx !== -1) {
      node.views.splice(idx, 1);
      if (node.activeViewId === viewId) {
        node.activeViewId = node.views[0] || null;
      }
      if (node.views.length === 0) {
        if (!node.edgeBar && !node.drawer) {
          node.emptyBehavior = 'prune';
        }
      }
    }
  } else {
    for (let i = 0; i < node.children.length; i++) {
      removeViewFromTreeInPlace(node.children[i], viewId);
    }
  }
}

function isEdgeBarBranch(node: LayoutNode): boolean {
  if (node.type === 'group') {
    return Boolean(node.edgeBar || node.drawer);
  }
  return (
    node.children.length > 0 &&
    node.children.every((ch) => isEdgeBarBranch(ch))
  );
}

function insertRootEdgeGroupInTree(
  clone: SplitNode,
  newGroup: GroupNode,
  zone: Exclude<DockZone, 'center'>
): SplitNode {
  if (clone.orientation === 'horizontal') {
    let startIdx = 0;
    while (
      startIdx < clone.children.length &&
      isEdgeBarBranch(clone.children[startIdx])
    ) {
      startIdx += 1;
    }
    let endIdx = clone.children.length;
    while (
      endIdx > startIdx &&
      isEdgeBarBranch(clone.children[endIdx - 1])
    ) {
      endIdx -= 1;
    }

    if (zone === 'left') {
      clone.children.splice(startIdx, 0, newGroup);
      return clone;
    }
    if (zone === 'right') {
      clone.children.splice(endIdx, 0, newGroup);
      return clone;
    }

    if (startIdx > 0 || endIdx < clone.children.length) {
      const middle = clone.children.slice(startIdx, endIdx);
      if (
        middle.length === 1 &&
        middle[0].type === 'split' &&
        middle[0].orientation === 'vertical'
      ) {
        if (zone === 'top') middle[0].children.unshift(newGroup);
        else middle[0].children.push(newGroup);
        return clone;
      }
      const middleSize =
        middle.reduce((sum, n) => sum + (n.size || 500), 0) || 760;
      const wrappedMiddle: SplitNode = {
        id: createUniqueTreeId('split-contents'),
        type: 'split',
        orientation: 'vertical',
        size: middleSize,
        cachedSize: middleSize,
        children:
          zone === 'top' ? [newGroup, ...middle] : [...middle, newGroup],
      };
      clone.children.splice(startIdx, endIdx - startIdx, wrappedMiddle);
      return clone;
    }

    clone.id = clone.id === 'root-split' ? 'split-main-row' : clone.id;
    return {
      id: 'root-split',
      type: 'split',
      orientation: 'vertical',
      size: 1000,
      children: zone === 'top' ? [newGroup, clone] : [clone, newGroup],
    };
  }

  if (zone === 'top' || zone === 'bottom') {
    if (zone === 'top') clone.children.unshift(newGroup);
    else clone.children.push(newGroup);
    return clone;
  }

  clone.id = clone.id === 'root-split' ? 'split-main-col' : clone.id;
  return {
    id: 'root-split',
    type: 'split',
    orientation: 'horizontal',
    size: 1000,
    children: zone === 'left' ? [newGroup, clone] : [clone, newGroup],
  };
}

export function dockViewToTargetInTree(
  root: SplitNode,
  viewId: string,
  targetGroupId: string,
  zone: DockZone,
  defaultRole: GroupRole = 'any',
  fallbackFactory?: () => SplitNode
): { rootGrid: SplitNode; activeGroupId: string } {
  targetGroupId = resolveGroupIdInTree(root, targetGroupId);
  const clone = cloneLayoutTree(root);

  if (zone !== 'center') {
    let isSoleViewSelfSplit = false;
    const checkSoleSelf = (n: LayoutNode) => {
      if (n.type === 'group') {
        if (
          n.id === targetGroupId &&
          n.views.length === 1 &&
          n.views[0] === viewId
        ) {
          isSoleViewSelfSplit = true;
        }
      } else {
        for (let i = 0; i < n.children.length; i++) {
          checkSoleSelf(n.children[i]);
        }
      }
    };
    checkSoleSelf(clone);
    if (isSoleViewSelfSplit) {
      return { rootGrid: root, activeGroupId: targetGroupId };
    }
  }

  removeViewFromTreeInPlace(clone, viewId);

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
          const sameAxis = node.orientation === splitOrientation;
          const childSpan = child.size || 500;
          const halfSpan = Math.max(120, Math.round(childSpan / 2));
          const childSplitSize = sameAxis ? halfSpan : 500;
          const newGroup: GroupNode = {
            id: newGroupId,
            type: 'group',
            size: childSplitSize,
            cachedSize: childSplitSize,
            collapsed: false,
            role: defaultRole,
            emptyBehavior: 'prune',
            constraints: { minSize: 120, snap: false },
            views: [viewId],
            activeViewId: viewId
          };
          const updatedTargetGroup: GroupNode = {
            ...child,
            size: childSplitSize,
            cachedSize: childSplitSize,
            constraints: sameAxis
              ? child.constraints
                ? { ...child.constraints }
                : undefined
              : {
                  minSize: 120,
                  snap: false
                }
          };
          nextChildren[i] = {
            id: createUniqueTreeId('split'),
            type: 'split',
            orientation: splitOrientation,
            size: childSpan,
            cachedSize: child.cachedSize || childSpan,
            constraints:
              !sameAxis && child.constraints
                ? { ...child.constraints }
                : undefined,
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
 * Docks a view into a named workbench `EdgeSlot`, creating the edge group or side column split if needed.
 * @ko 뷰를 지정된 워크벤치 가장자리 슬롯(`EdgeSlot`)에 도킹하며, 필요 시 슬롯 그룹이나 측면 컬럼 분할을 생성합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param viewId - View identifier to dock into the edge slot.
 * @ko @param viewId - 가장자리 슬롯에 도킹할 뷰 ID.
 * @param slot - Destination edge slot (`left-top`, `left-bottom`, `right-top`, `right-bottom`, `bottom`).
 * @ko @param slot - 대상 가장자리 슬롯 식별자.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @returns Normalized root grid and the edge group ID hosting `viewId`.
 * @ko @returns 정규화된 루트 그리드와 `viewId`가 배치된 가장자리 그룹 ID.
 */
export function dockViewToEdgeSlotInTree(
  root: SplitNode,
  viewId: string,
  slot: EdgeSlot,
  fallbackFactory?: () => SplitNode,
  insertIndex?: number | null
): { rootGrid: SplitNode; activeGroupId: string } {
  const clone = cloneLayoutTree(root);

  let effectiveInsertIndex = insertIndex;
  if (effectiveInsertIndex !== undefined && effectiveInsertIndex !== null) {
    const inspectSameSlot = (n: LayoutNode): void => {
      if (n.type === 'group' && n.edgeSlot === slot) {
        const prevIdx = n.views.indexOf(viewId);
        if (prevIdx !== -1 && prevIdx < effectiveInsertIndex!) {
          effectiveInsertIndex = effectiveInsertIndex! - 1;
        }
      } else if (n.type === 'split') {
        for (let i = 0; i < n.children.length; i++) {
          inspectSameSlot(n.children[i]);
        }
      }
    };
    inspectSameSlot(clone);
  }

  removeViewFromTreeInPlace(clone, viewId);

  let targetGroupId = '';
  const isBottomSlot = slot === 'bottom-left' || slot === 'bottom-right';

  function attachToEdge(node: LayoutNode, parentSplit: SplitNode | null = null): boolean {
    if (node.type === 'group' && node.edgeSlot === slot) {
      const existingIdx = node.views.indexOf(viewId);
      if (existingIdx !== -1) {
        node.views.splice(existingIdx, 1);
      }
      const clampedIdx =
        effectiveInsertIndex !== undefined && effectiveInsertIndex !== null
          ? Math.max(0, Math.min(node.views.length, effectiveInsertIndex))
          : node.views.length;
      node.views.splice(clampedIdx, 0, viewId);
      node.edgeBar = true;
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

  if (!attachToEdge(clone, null)) {
    const createdGroup: GroupNode = {
      id: `group-${slot}`,
      type: 'group',
      size: isBottomSlot ? 210 : 250,
      cachedSize: isBottomSlot ? 210 : 250,
      collapsed: false,
      role: 'tool',
      emptyBehavior: 'keep',
      edgeSlot: slot,
      edgeBar: true,
      constraints: {
        minSize: 120,
        maxSize: isBottomSlot ? 520 : 560,
        snap: false,
      },
      views: [viewId],
      activeViewId: viewId,
    };
    targetGroupId = createdGroup.id;

    const mainRow: SplitNode =
      clone.orientation === 'horizontal'
        ? clone
        : ((clone.children.find(
            (c) => c.type === 'split' && c.orientation === 'horizontal'
          ) as SplitNode | undefined) || clone);

    if (slot === 'left-top' || slot === 'left-bottom') {
      const existingLeftIdx = mainRow.children.findIndex(
        (c) =>
          (c.type === 'split' &&
            c.orientation === 'vertical' &&
            c.children.some(
              (ch) =>
                ch.type === 'group' &&
                (ch.edgeSlot === 'left-top' || ch.edgeSlot === 'left-bottom')
            )) ||
          (c.type === 'group' &&
            (c.edgeSlot === 'left-top' || c.edgeSlot === 'left-bottom'))
      );
      if (existingLeftIdx !== -1) {
        const existing = mainRow.children[existingLeftIdx];
        if (existing.type === 'split') {
          createdGroup.size = 500;
          createdGroup.cachedSize = 500;
          if (slot === 'left-top') existing.children.unshift(createdGroup);
          else existing.children.push(createdGroup);
          existing.collapsed = false;
        } else {
          const colWidth = existing.size || existing.cachedSize || 240;
          existing.size = 500;
          existing.cachedSize = 500;
          createdGroup.size = 500;
          createdGroup.cachedSize = 500;
          mainRow.children[existingLeftIdx] = {
            id: createUniqueTreeId('split'),
            type: 'split',
            orientation: 'vertical',
            size: colWidth,
            cachedSize: colWidth,
            collapsed: false,
            constraints: { minSize: 120, maxSize: 520, snap: false },
            children:
              slot === 'left-top'
                ? [createdGroup, existing]
                : [existing, createdGroup],
          };
        }
      } else {
        mainRow.children.unshift(createdGroup);
      }
    } else if (slot === 'right-top' || slot === 'right-bottom') {
      const existingRightIdx = mainRow.children.findIndex(
        (c) =>
          (c.type === 'split' &&
            c.orientation === 'vertical' &&
            c.children.some(
              (ch) =>
                ch.type === 'group' &&
                (ch.edgeSlot === 'right-top' || ch.edgeSlot === 'right-bottom')
            )) ||
          (c.type === 'group' &&
            (c.edgeSlot === 'right-top' || c.edgeSlot === 'right-bottom'))
      );
      if (existingRightIdx !== -1) {
        const existing = mainRow.children[existingRightIdx];
        if (existing.type === 'split') {
          createdGroup.size = 500;
          createdGroup.cachedSize = 500;
          if (slot === 'right-top') existing.children.unshift(createdGroup);
          else existing.children.push(createdGroup);
          existing.collapsed = false;
        } else {
          const colWidth = existing.size || existing.cachedSize || 270;
          existing.size = 500;
          existing.cachedSize = 500;
          createdGroup.size = 500;
          createdGroup.cachedSize = 500;
          mainRow.children[existingRightIdx] = {
            id: createUniqueTreeId('split'),
            type: 'split',
            orientation: 'vertical',
            size: colWidth,
            cachedSize: colWidth,
            collapsed: false,
            constraints: { minSize: 120, maxSize: 560, snap: false },
            children:
              slot === 'right-top'
                ? [createdGroup, existing]
                : [existing, createdGroup],
          };
        }
      } else {
        mainRow.children.push(createdGroup);
      }
    } else if (isBottomSlot) {
      if (clone.orientation !== 'vertical') {
        const wrappedMainRow: SplitNode = {
          ...clone,
          id: clone.id === 'root-split' ? 'split-main-row' : clone.id,
          size: 720,
          cachedSize: 720,
        };
        clone.id = 'root-split';
        clone.orientation = 'vertical';
        clone.size = 1000;
        clone.cachedSize = 1000;
        clone.children = [wrappedMainRow, createdGroup];
      } else {
        const existingBottomIdx = clone.children.findIndex(
          (c) =>
            (c.type === 'split' &&
              c.orientation === 'horizontal' &&
              c.children.some(
                (ch) =>
                  ch.type === 'group' &&
                  (ch.edgeSlot === 'bottom-left' ||
                    ch.edgeSlot === 'bottom-right')
              )) ||
            (c.type === 'group' &&
              (c.edgeSlot === 'bottom-left' || c.edgeSlot === 'bottom-right'))
        );
        if (existingBottomIdx !== -1) {
          const existing = clone.children[existingBottomIdx];
          if (existing.type === 'split') {
            createdGroup.size = 500;
            createdGroup.cachedSize = 500;
            if (slot === 'bottom-left') existing.children.unshift(createdGroup);
            else existing.children.push(createdGroup);
            existing.collapsed = false;
          } else {
            const rowHeight = existing.size || existing.cachedSize || 210;
            existing.size = 500;
            existing.cachedSize = 500;
            createdGroup.size = 500;
            createdGroup.cachedSize = 500;
            clone.children[existingBottomIdx] = {
              id: createUniqueTreeId('split'),
              type: 'split',
              orientation: 'horizontal',
              size: rowHeight,
              cachedSize: rowHeight,
              collapsed: false,
              constraints: { minSize: 120, maxSize: 520, snap: false },
              children:
                slot === 'bottom-left'
                  ? [createdGroup, existing]
                  : [existing, createdGroup],
            };
          }
        } else {
          clone.children.push(createdGroup);
        }
      }
    }
  }

  return {
    activeGroupId: targetGroupId,
    rootGrid: (normalizeTree(clone, true, fallbackFactory) as SplitNode) || clone
  };
}

/**
 * Docks a view along the outer perimeter of the root container (`left`, `right`, `top`, or `bottom`).
 * @ko 워크벤치 루트 컨테이너의 최외곽 가장자리(`left`, `right`, `top`, `bottom`)에 새 그룹을 생성하여 뷰를 도킹합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param viewId - View identifier to dock at the root edge.
 * @ko @param viewId - 루트 외곽에 도킹할 뷰 ID.
 * @param zone - Outer root perimeter zone (`left`, `right`, `top`, `bottom`).
 * @ko @param zone - 루트 외곽 드롭 방향 (`left`, `right`, `top`, `bottom`).
 * @param defaultRole - Role assigned to the newly created outer group.
 * @ko @param defaultRole - 새로 생성되는 외곽 그룹의 기본 역할.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @returns Normalized root grid and the active outer group ID.
 * @ko @returns 정규화된 루트 그리드와 활성 외곽 그룹 ID.
 */
export function dockViewToRootEdgeInTree(
  root: SplitNode,
  viewId: string,
  zone: Exclude<DockZone, 'center'>,
  defaultRole: GroupRole = 'any',
  fallbackFactory?: () => SplitNode
): { rootGrid: SplitNode; activeGroupId: string } {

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

  removeViewFromTreeInPlace(clone, viewId);

  const newGroupId = createUniqueTreeId(`group-root-${zone}`);
  const newGroup: GroupNode = {
    id: newGroupId,
    type: 'group',
    size: 240,
    cachedSize: 240,
    collapsed: false,
    role: defaultRole,
    emptyBehavior: 'prune',
    constraints: { minSize: 120, snap: false },
    views: [viewId],
    activeViewId: viewId
  };

  const mutatedRoot = insertRootEdgeGroupInTree(clone, newGroup, zone);

  return {
    activeGroupId: newGroupId,
    rootGrid:
      (normalizeTree(mutatedRoot, true, fallbackFactory) as SplitNode) || mutatedRoot
  };
}

/**
 * Moves or reorders a view to `targetIndex` inside `targetGroupId` while enforcing pinned-tab partition boundaries.
 * @ko 고정 탭(Pinned Tab) 영역 경계를 유지하면서 뷰를 대상 그룹(`targetGroupId`)의 `targetIndex` 위치로 이동·재배열합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param targetGroupId - Destination group identifier.
 * @ko @param targetGroupId - 대상 그룹 ID.
 * @param viewId - View identifier to insert or reorder.
 * @ko @param viewId - 이동 또는 순서를 변경할 뷰 ID.
 * @param targetIndex - Desired insertion index in the group's tab bar.
 * @ko @param targetIndex - 탭 바 내 희망 삽입 인덱스.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @param pinnedViewIds - Optional set of pinned view IDs kept at the leading edge of each tab bar.
 * @ko @param pinnedViewIds - 탭 바 앞쪽에 고정되는 핀 설정 뷰 ID 집합.
 * @returns Normalized root split node.
 * @ko @returns 정규화된 루트 분할 노드.
 */
export function reorderGroupViewInTree(
  root: SplitNode,
  targetGroupId: string,
  viewId: string,
  targetIndex: number,
  fallbackFactory?: () => SplitNode,
  pinnedViewIds?: ReadonlySet<string>
): SplitNode {
  targetGroupId = resolveGroupIdInTree(root, targetGroupId);
  const clone = cloneLayoutTree(root);

  function removeExisting(node: LayoutNode) {
    if (node.type === 'group') {
      const idx = node.views.indexOf(viewId);
      if (idx !== -1) {
        node.views.splice(idx, 1);
        if (node.activeViewId === viewId) {
          node.activeViewId = node.views[Math.min(idx, node.views.length - 1)] || null;
        }
        if (node.views.length === 0 && node.id !== targetGroupId) {
          if (!node.edgeBar && !node.drawer) {
            node.emptyBehavior = 'prune';
          }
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
      // Enforce pinned-tab partition so pinned tabs stay ahead of unpinned tabs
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

/**
 * Resets all children of `splitId` to equal relative weights (`1000 / count`) and uncollapses non-empty siblings.
 * @ko 지정된 분할 노드(`splitId`)의 모든 자식 크기를 균등 비율(`1000 / count`)로 초기화하고 비어 있지 않은 형제를 펼칩니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param splitId - Identifier of the split container to equalize.
 * @ko @param splitId - 자식 크기를 균등화할 분할 컨테이너 ID.
 * @returns Cloned root split node with equalized child weights.
 * @ko @returns 자식 비율이 균등화된 복제 루트 분할 노드.
 */
export function equalizeSplitChildrenInTree(root: SplitNode, splitId: string): SplitNode {
  if (splitId === 'root') splitId = root.id;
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

/**
 * Scans the layout tree to locate all edge-slot groups, side columns, and their aggregate visibility flags.
 * @ko 레이아웃 트리를 순회하여 모든 가장자리 슬롯 그룹, 좌우 컬럼 분할 노드 및 가시성 상태를 수집합니다.
 *
 * @param root - Root split node to scan.
 * @ko @param root - 스캔할 루트 분할 노드.
 * @returns Edge group references and left/right sidebar visibility summary.
 * @ko @returns 가장자리 그룹 참조와 좌우 사이드바 가시성 요약 객체.
 */
export function scanEdgeGroups(root: SplitNode): EdgeGroupsScanResult {
  const result: EdgeGroupsScanResult = {
    leftCol: null,
    leftTopEdgeBar: null,
    leftBottomEdgeBar: null,
    rightCol: null,
    rightTopEdgeBar: null,
    rightBottomEdgeBar: null,
    bottomRow: null,
    bottomLeftEdgeBar: null,
    bottomRightEdgeBar: null,
    leftVisible: false,
    rightVisible: false,
    bottomVisible: false,
  };

  function scan(node: LayoutNode) {
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        const c = node.children[i];
        if (c.type === 'group') {
          if (c.edgeSlot === 'left-top' || c.edgeSlot === 'left-bottom') {
            if (!result.leftCol && node.orientation === 'vertical')
              result.leftCol = node;
          } else if (
            c.edgeSlot === 'right-top' ||
            c.edgeSlot === 'right-bottom'
          ) {
            if (!result.rightCol && node.orientation === 'vertical')
              result.rightCol = node;
          } else if (
            c.edgeSlot === 'bottom-left' ||
            c.edgeSlot === 'bottom-right'
          ) {
            if (!result.bottomRow && node.orientation === 'horizontal')
              result.bottomRow = node;
          }
        }
        scan(c);
      }
    } else {
      if (node.edgeSlot === 'left-top') result.leftTopEdgeBar = node;
      else if (node.edgeSlot === 'left-bottom') result.leftBottomEdgeBar = node;
      else if (node.edgeSlot === 'right-top') result.rightTopEdgeBar = node;
      else if (node.edgeSlot === 'right-bottom')
        result.rightBottomEdgeBar = node;
      else if (node.edgeSlot === 'bottom-left') result.bottomLeftEdgeBar = node;
      else if (node.edgeSlot === 'bottom-right')
        result.bottomRightEdgeBar = node;
    }
  }

  scan(root);
  result.leftVisible = Boolean(
    (result.leftCol && !isSubtreeCollapsed(result.leftCol)) ||
      (result.leftTopEdgeBar && !isSubtreeCollapsed(result.leftTopEdgeBar)) ||
      (result.leftBottomEdgeBar &&
        !isSubtreeCollapsed(result.leftBottomEdgeBar))
  );
  result.rightVisible = Boolean(
    (result.rightCol && !isSubtreeCollapsed(result.rightCol)) ||
      (result.rightTopEdgeBar && !isSubtreeCollapsed(result.rightTopEdgeBar)) ||
      (result.rightBottomEdgeBar &&
        !isSubtreeCollapsed(result.rightBottomEdgeBar))
  );
  result.bottomVisible = Boolean(
    (result.bottomRow && !isSubtreeCollapsed(result.bottomRow)) ||
      (result.bottomLeftEdgeBar &&
        !isSubtreeCollapsed(result.bottomLeftEdgeBar)) ||
      (result.bottomRightEdgeBar &&
        !isSubtreeCollapsed(result.bottomRightEdgeBar))
  );
  return result;
}

/**
 * Reconciles a restored layout tree against `validViewIds`, deduplicating tabs and pruning unknown view references.
 * @ko 복원된 레이아웃 트리를 유효한 뷰 목록(`validViewIds`)과 대조하여 중복 탭과 미등록 고아 뷰 참조를 제거합니다.
 *
 * @param root - Restored root split node prior to view validation.
 * @ko @param root - 뷰 유효성 검증 전의 복원된 루트 분할 노드.
 * @param validViewIds - Set of currently registered and restorable view IDs.
 * @ko @param validViewIds - 현재 등록되어 복원 가능한 유효 뷰 ID 집합.
 * @param fallbackFactory - Factory invoked when reconciliation leaves the tree empty.
 * @ko @param fallbackFactory - 정합성 보정 후 트리가 비어 있을 때 호출할 폴백 팩토리.
 * @returns Reconciled and normalized root split node.
 * @ko @returns 정합성 보정 및 정규화가 완료된 루트 분할 노드.
 */
export function reconcileRestoredTree(
  root: SplitNode,
  validViewIds: ReadonlySet<string>,
  fallbackFactory: () => SplitNode = createFallbackContentsTree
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
 * Swaps the view lists and active view selections between two groups in place within the grid topology.
 * @ko 그리드 분할 구조는 유지한 채 두 그룹(`sourceGroupId`, `targetGroupId`)의 뷰 목록과 활성 뷰를 맞바꿉니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param sourceGroupId - First group identifier.
 * @ko @param sourceGroupId - 원본 그룹 ID.
 * @param targetGroupId - Second group identifier.
 * @ko @param targetGroupId - 대상 그룹 ID.
 * @returns Cloned root split node with swapped group contents, or `root` if unchanged.
 * @ko @returns 두 그룹의 뷰 구성이 교환된 복제 루트 분할 노드, 또는 변경 사항이 없으면 `root`.
 */
export function swapGroupsInTree(
  root: SplitNode,
  sourceGroupId: string,
  targetGroupId: string
): SplitNode {
  sourceGroupId = resolveGroupIdInTree(root, sourceGroupId);
  targetGroupId = resolveGroupIdInTree(root, targetGroupId);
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
  src.collapsed = src.views.length === 0 && !src.isContentsRootGroup;

  dst.views = tempViews;
  dst.activeViewId = tempActive;
  dst.collapsed = dst.views.length === 0 && !dst.isContentsRootGroup;

  return clone;
}

/**
 * Docks all views of `sourceGroupId` onto `targetGroupId`, swapping groups on `center` or splitting along outer zones.
 * @ko 원본 그룹(`sourceGroupId`) 전체를 대상 그룹(`targetGroupId`)에 도킹하며, `center`면 맞바꾸고 외곽 영역이면 분할합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param sourceGroupId - Dragged group identifier.
 * @ko @param sourceGroupId - 드래그된 원본 그룹 ID.
 * @param targetGroupId - Drop target group identifier.
 * @ko @param targetGroupId - 드롭 대상 그룹 ID.
 * @param zone - Drop zone relative to `targetGroupId`.
 * @ko @param zone - 대상 그룹 기준 드롭 방향.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @returns Normalized root grid and resulting active group ID.
 * @ko @returns 정규화된 루트 그리드와 도킹 후 활성 그룹 ID.
 */
export function dockGroupToTargetInTree(
  root: SplitNode,
  sourceGroupId: string,
  targetGroupId: string,
  zone: DockZone,
  fallbackFactory?: () => SplitNode
): { rootGrid: SplitNode; activeGroupId: string } {
  sourceGroupId = resolveGroupIdInTree(root, sourceGroupId);
  targetGroupId = resolveGroupIdInTree(root, targetGroupId);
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
        if (!node.edgeBar && !node.drawer) {
          node.emptyBehavior = 'prune';
        }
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
          const sameAxis = node.orientation === splitOrientation;
          const childSpan = child.size || 500;
          const halfSpan = Math.max(120, Math.round(childSpan / 2));
          const childSplitSize = sameAxis ? halfSpan : 500;
          const newGroup: GroupNode = {
            id: newGroupId,
            type: 'group',
            size: childSplitSize,
            cachedSize: childSplitSize,
            collapsed: false,
            role: extractedRole,
            emptyBehavior: 'prune',
            constraints: { minSize: 120, snap: false },
            views: extractedViews,
            activeViewId: extractedActive || extractedViews[0] || null
          };
          const updatedTargetGroup: GroupNode = {
            ...child,
            size: childSplitSize,
            cachedSize: childSplitSize,
            constraints: sameAxis
              ? child.constraints
                ? { ...child.constraints }
                : undefined
              : {
                  minSize: 120,
                  snap: false
                }
          };
          nextChildren[i] = {
            id: createUniqueTreeId('split'),
            type: 'split',
            orientation: splitOrientation,
            size: childSpan,
            cachedSize: child.cachedSize || childSpan,
            constraints:
              !sameAxis && child.constraints
                ? { ...child.constraints }
                : undefined,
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
 * Moves all views from `sourceGroupId` into a new group docked at the outer perimeter of the root container.
 * @ko 원본 그룹(`sourceGroupId`)의 모든 뷰를 추출하여 루트 컨테이너 최외곽 가장자리의 새 그룹으로 도킹합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param sourceGroupId - Source group identifier to relocate.
 * @ko @param sourceGroupId - 이동할 원본 그룹 ID.
 * @param zone - Outer root perimeter zone (`left`, `right`, `top`, `bottom`).
 * @ko @param zone - 루트 외곽 드롭 영역 (`left`, `right`, `top`, `bottom`).
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @returns Normalized root grid and the newly created outer group ID.
 * @ko @returns 정규화된 루트 그리드와 새로 생성된 외곽 그룹 ID.
 */
export function dockGroupToRootEdgeInTree(
  root: SplitNode,
  sourceGroupId: string,
  zone: Exclude<DockZone, 'center'>,
  fallbackFactory?: () => SplitNode
): { rootGrid: SplitNode; activeGroupId: string } {
  sourceGroupId = resolveGroupIdInTree(root, sourceGroupId);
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
        if (!node.edgeBar && !node.drawer) {
          node.emptyBehavior = 'prune';
        }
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
    constraints: { minSize: 120, snap: false },
    views: extractedViews,
    activeViewId: extractedActive || extractedViews[0] || null
  };

  const mutatedRoot = insertRootEdgeGroupInTree(clone, newGroup, zone);

  return {
    activeGroupId: newGroupId,
    rootGrid:
      (normalizeTree(mutatedRoot, true, fallbackFactory) as SplitNode) || mutatedRoot
  };
}

/**
 * Extracts all views from `groupId` so the caller can promote the group into a detached floating window.
 * @ko 지정된 그룹(`groupId`)을 플로팅 창으로 분리할 수 있도록 모든 뷰를 추출하고 남은 그리드 트리를 정규화합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param groupId - Identifier of the group to tear off.
 * @ko @param groupId - 분리할 대상 그룹 ID.
 * @param fallbackFactory - Optional fallback root tree factory.
 * @ko @param fallbackFactory - 선택적 폴백 루트 트리 팩토리.
 * @returns Normalized remaining root grid plus extracted view IDs and active view ID.
 * @ko @returns 정규화된 잔여 루트 그리드와 추출된 뷰 목록 및 활성 뷰 ID.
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
  groupId = resolveGroupIdInTree(root, groupId);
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
 * Finds the nearest visible group in a cardinal direction (`left`, `right`, `up`, `down`) for spatial keyboard navigation.
 * @ko 방향키 기반 공간 포커스 이동을 위해 기준 그룹에서 지정된 방향(`left`, `right`, `up`, `down`)으로 가장 가까운 가시 그룹 ID를 찾습니다.
 *
 * @param groupRects - Solved group geometry map keyed by group ID.
 * @ko @param groupRects - 그룹 ID를 키로 하는 계산된 그룹 기하 맵.
 * @param currentGroupId - Currently focused group ID.
 * @ko @param currentGroupId - 현재 포커스된 기준 그룹 ID.
 * @param direction - Cardinal navigation direction.
 * @ko @param direction - 포커스를 이동할 상하좌우 방향.
 * @returns Nearest candidate group ID in `direction`, or `null` if none exists.
 * @ko @returns 해당 방향에서 가장 가까운 후보 그룹 ID, 또는 없으면 `null`.
 */
export function findAdjacentGroupId(
  groupRects: Record<string, GroupGeometry>,
  currentGroupId: string,
  direction: 'left' | 'right' | 'up' | 'down'
): string | null {
  const current = groupRects[currentGroupId];
  if (!current) return null;
  const {
    collapsed: curCollapsed,
    width: curW,
    height: curH,
    left: curLeft,
    top: curTop
  } = current;
  if (curCollapsed || curW <= 1 || curH <= 1) {
    return null;
  }

  const curCenterX = curLeft + curW * 0.5;
  const curCenterY = curTop + curH * 0.5;
  const curRight = curLeft + curW;
  const curBottom = curTop + curH;

  let bestId: string | null = null;
  let bestScore = Infinity;

  for (const id in groupRects) {
    if (id === currentGroupId) continue;
    const cand = groupRects[id];
    if (!cand) continue;
    const {
      collapsed: candCollapsed,
      width: candW,
      height: candH,
      left: candLeft,
      top: candTop
    } = cand;
    if (candCollapsed || candW <= 1 || candH <= 1) {
      continue;
    }

    const candCenterX = candLeft + candW * 0.5;
    const candCenterY = candTop + candH * 0.5;
    const candRight = candLeft + candW;
    const candBottom = candTop + candH;

    let primaryDist = 0;
    let crossDist = 0;

    if (direction === 'left') {
      if (candCenterX >= curCenterX - 1) continue;
      primaryDist = Math.max(0, curLeft - candRight);
      const overlapY =
        Math.min(curBottom, candBottom) - Math.max(curTop, candTop);
      crossDist = overlapY > 0 ? 0 : Math.abs(curCenterY - candCenterY);
    } else if (direction === 'right') {
      if (candCenterX <= curCenterX + 1) continue;
      primaryDist = Math.max(0, candLeft - curRight);
      const overlapY =
        Math.min(curBottom, candBottom) - Math.max(curTop, candTop);
      crossDist = overlapY > 0 ? 0 : Math.abs(curCenterY - candCenterY);
    } else if (direction === 'up') {
      if (candCenterY >= curCenterY - 1) continue;
      primaryDist = Math.max(0, curTop - candBottom);
      const overlapX =
        Math.min(curRight, candRight) - Math.max(curLeft, candLeft);
      crossDist = overlapX > 0 ? 0 : Math.abs(curCenterX - candCenterX);
    } else {
      if (candCenterY <= curCenterY + 1) continue;
      primaryDist = Math.max(0, candTop - curBottom);
      const overlapX =
        Math.min(curRight, candRight) - Math.max(curLeft, candLeft);
      crossDist = overlapX > 0 ? 0 : Math.abs(curCenterX - candCenterX);
    }

    // Favor cross-axis overlap first, then weight perpendicular drift higher than primary gap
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
