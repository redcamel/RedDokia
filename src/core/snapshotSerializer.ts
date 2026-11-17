import type {
  LayoutNode,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaSerializedSnapshot,
  RedDokiaViewMetadataPatch,
  RedDokiaViewSchema,
  SplitNode
} from './types';
import {
  normalizeTree,
  openViewInDocumentGroupInTree,
  reconcileRestoredTree
} from './treeOps';

/**
 * Prunes unmounted dynamic view metadata patches while retaining base views and active host views.
 * @ko 정적 기본 뷰와 활성 호스트에 마운트된 뷰는 유지하고 닫힌 동적 뷰 메타데이터 패치를 정리합니다.
 *
 * @param nextRoot - Next normalized root split node.
 * @ko @param nextRoot - 다음 정규화된 루트 분할 노드.
 * @param currentRuntimeViews - Current runtime view metadata patch map.
 * @ko @param currentRuntimeViews - 현재 런타임 뷰 메타데이터 패치 맵.
 * @param nextFloatingGroups - Next floating window groups, if any.
 * @ko @param nextFloatingGroups - 다음 플로팅 창 그룹 목록.
 * @param baseViews - Registered static base view dictionary.
 * @ko @param baseViews - 등록된 정적 기본 뷰 사전.
 * @param onCleanupViewId - Optional callback invoked for each evicted dynamic view ID.
 * @ko @param onCleanupViewId - 제거된 각 동적 뷰 ID에 대해 호출되는 정리 콜백.
 * @param popoutViewIds - View IDs currently hosted in external popout windows.
 * @ko @param popoutViewIds - 외부 팝아웃 창에서 호스팅 중인 뷰 ID 목록.
 * @returns Filtered runtime view metadata map, or `undefined` when empty.
 * @ko @returns 정리된 런타임 뷰 메타데이터 맵, 또는 항목이 없으면 `undefined`.
 */
export function pruneClosedDynamicViews(
  nextRoot: SplitNode,
  currentRuntimeViews: Record<string, RedDokiaViewMetadataPatch> | undefined,
  nextFloatingGroups: RedDokiaFloatingGroup[] | undefined,
  baseViews: Record<string, RedDokiaViewSchema>,
  onCleanupViewId?: (viewId: string) => void,
  popoutViewIds?: readonly string[]
): Record<string, RedDokiaViewMetadataPatch> | undefined {
  if (!currentRuntimeViews) return undefined;
  const mountedIds = new Set<string>();

  function collectMounted(node: LayoutNode) {
    if (node.type === 'group') {
      for (let i = 0; i < node.views.length; i++) {
        mountedIds.add(node.views[i]);
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        collectMounted(node.children[i]);
      }
    }
  }
  collectMounted(nextRoot);

  if (nextFloatingGroups) {
    for (let i = 0; i < nextFloatingGroups.length; i++) {
      const fg = nextFloatingGroups[i];
      for (let j = 0; j < fg.views.length; j++) {
        mountedIds.add(fg.views[j]);
      }
    }
  }

  if (popoutViewIds) {
    for (let i = 0; i < popoutViewIds.length; i++) {
      mountedIds.add(popoutViewIds[i]);
    }
  }

  // Retain static base views and any dynamic views still mounted across grid, floating, or popout hosts
  const nextRuntime: Record<string, RedDokiaViewMetadataPatch> = {};
  let hasEntries = false;
  for (const vId in currentRuntimeViews) {
    if (baseViews[vId] || mountedIds.has(vId)) {
      nextRuntime[vId] = currentRuntimeViews[vId];
      hasEntries = true;
    } else if (onCleanupViewId) {
      onCleanupViewId(vId);
    }
  }
  return hasEntries ? nextRuntime : undefined;
}

function sanitizeRuntimeViewsForSerialization(
  runtimeViews: Record<string, RedDokiaViewMetadataPatch> | undefined
): Record<string, RedDokiaViewMetadataPatch> | undefined {
  if (!runtimeViews) return undefined;
  const result: Record<string, RedDokiaViewMetadataPatch> = {};
  let hasAny = false;
  for (const vId in runtimeViews) {
    const patch = runtimeViews[vId];
    if (!patch || typeof patch !== 'object') continue;
    const cleanPatch: RedDokiaViewMetadataPatch = { ...patch };
    // Strip non-serializable DOM/framework component icon values before JSON serialization
    if (cleanPatch.icon !== undefined && typeof cleanPatch.icon !== 'string') {
      delete cleanPatch.icon;
    }
    result[vId] = cleanPatch;
    hasAny = true;
  }
  return hasAny ? result : undefined;
}

/**
 * Serializes a workbench layout state into a formatted JSON snapshot string.
 * @ko 워크벤치 레이아웃 상태를 포맷팅된 JSON 스냅샷 문자열로 직렬화합니다.
 *
 * @remarks
 * Folds any active external popout views back into the document grid inside the serialized copy and strips non-string icon nodes from runtime metadata.
 * @ko @remarks
 * 외부 팝아웃 창에 열려 있는 뷰들을 직렬화 사본의 문서 그리드로 재편입하고, 런타임 메타데이터에서 직렬화 불가능한 비문자열 아이콘 값을 제거합니다.
 *
 * @param state - Current workbench layout state to serialize.
 * @ko @param state - 직렬화할 현재 워크벤치 레이아웃 상태.
 * @param fallbackVersion - Schema version string used when `state.version` is unset.
 * @ko @param fallbackVersion - `state.version`이 없을 때 사용할 기본 버전 문자열.
 * @param popoutViewIds - Optional view IDs currently open in popout windows.
 * @ko @param popoutViewIds - 현재 팝아웃 창에 열려 있는 뷰 ID 목록.
 * @param fallbackTreeFactory - Optional factory for a fallback center tree during normalization.
 * @ko @param fallbackTreeFactory - 정규화 시 사용할 폴백 중앙 트리 팩토리 함수.
 * @returns Pretty-printed JSON snapshot string.
 * @ko @returns 들여쓰기가 적용된 직렬화 JSON 스냅샷 문자열.
 */
export function createSerializedSnapshotJson(
  state: RedDokiaLayoutState,
  fallbackVersion = '1',
  popoutViewIds?: readonly string[],
  fallbackTreeFactory?: () => SplitNode
): string {
  const {
    rootGrid,
    themeId,
    edgeBars,
    edgeDrawerSlots,
    statusBarVisible,
    activeGroupId,
    floatingGroups,
    runtimeViews
  } = state;
  let serializedRoot = rootGrid;
  // Fold active popout window views back into the document grid for durable snapshot persistence
  if (popoutViewIds && popoutViewIds.length > 0) {
    for (let i = 0; i < popoutViewIds.length; i++) {
      const vId = popoutViewIds[i];
      if (!vId) continue;
      const res = openViewInDocumentGroupInTree(
        serializedRoot,
        vId,
        fallbackTreeFactory
      );
      serializedRoot = res.rootGrid;
    }
  }

  const snapshot: RedDokiaSerializedSnapshot = {
    __reddokiaSnapshot: true,
    version: String(fallbackVersion),
    themeId,
    edgeBars,
    edgeDrawerSlots,
    statusBarVisible,
    activeGroupId,
    rootGrid: serializedRoot,
    floatingGroups,
    runtimeViews: sanitizeRuntimeViewsForSerialization(runtimeViews)
  };
  return JSON.stringify(snapshot, null, 2);
}

/**
 * Configuration options for parsing, validating, and reconciling a persisted layout snapshot.
 * @ko 저장된 레이아웃 스냅샷을 파싱, 검증 및 정합성 보정할 때 사용하는 설정 옵션입니다.
 */
export interface ParseSnapshotOptions {
  /**
   * Expected snapshot storage version string (`'1'` by default).
   * @ko 기대하는 스냅샷 스토리지 버전 문자열 (기본값 `'1'`).
   */
  storageVersion?: string;
  /**
   * Whether snapshots with mismatched `version` strings must be rejected (`false` by default).
   * @ko 스냅샷의 `version`이 일치하지 않을 때 복원을 거부할지 여부 (기본값 `false`).
   */
  requireVersionMatch?: boolean;
  /**
   * Registered static base view specifications keyed by view ID.
   * @ko 뷰 ID를 키로 하는 정적 기본 뷰 명세 맵.
   */
  baseViews: Record<string, RedDokiaViewSchema>;
  /**
   * Factory returning a clean fallback root split tree when restoration empties the grid.
   * @ko 복원 결과가 비어 있을 때 기본 루트 분할 트리를 생성하는 팩토리 함수.
   */
  fallbackTreeFactory: () => SplitNode;
  /**
   * Fallback theme identifier when omitted from the snapshot.
   * @ko 스냅샷에 테마 ID가 없을 때 사용할 기본 테마 식별자.
   */
  defaultThemeId: string;
  /**
   * Fallback status bar visibility when omitted from the snapshot.
   * @ko 스냅샷에 상태 표시줄 설정이 없을 때 사용할 기본 표시 여부.
   */
  showStatusBar: boolean;
  /**
   * Fallback active group identifier when omitted from the snapshot.
   * @ko 스냅샷에 활성 그룹 ID가 없을 때 사용할 기본 활성 그룹 식별자.
   */
  defaultActiveGroupId: string;
  /**
   * Optional existing workbench state used to fill omitted shell preferences.
   * @ko 스냅샷에서 생략된 셸 환경설정을 보완할 기존 워크벤치 상태.
   */
  existingState?: RedDokiaLayoutState;
  /**
   * Predicate checking whether a dynamic view ID has an imperative component registered in memory.
   * @ko 동적 뷰 ID에 대응하는 인메모리 컴포넌트가 직접 등록되어 있는지 확인하는 조건 함수.
   */
  hasDirectDynamicComponent?: (viewId: string) => boolean;
  /**
   * Optional cleanup callback invoked for orphaned dynamic views removed during reconciliation.
   * @ko 정합성 보정 중 제거된 고아 동적 뷰 ID마다 호출되는 정리 콜백.
   */
  onCleanupViewId?: (viewId: string) => void;
}

/**
 * Parses a raw snapshot payload and reconciles its layout tree and floating groups against registered views.
 * @ko 원시 스냅샷 데이터를 파싱하고 등록된 뷰 목록을 기준으로 레이아웃 트리와 플로팅 그룹의 정합성을 보정합니다.
 *
 * @remarks
 * Evicts unknown orphan view IDs, validates version compatibility when `requireVersionMatch` is enabled, and returns `null` safely on malformed input.
 * @ko @remarks
 * 등록되지 않은 고아 뷰 ID를 제거하고 `requireVersionMatch` 설정에 따라 버전을 검증하며, 잘못된 입력에 대해서는 예외 없이 `null`을 반환합니다.
 *
 * @param rawInput - Serialized JSON string or pre-parsed snapshot object.
 * @ko @param rawInput - 직렬화된 JSON 문자열 또는 파싱된 스냅샷 객체.
 * @param options - Validation, fallback, and view-reconciliation options.
 * @ko @param options - 버전 검증, 폴백 및 뷰 정합성 보정 옵션.
 * @returns Reconciled workbench layout state, or `null` if invalid or version-incompatible.
 * @ko @returns 정합성이 보정된 워크벤치 레이아웃 상태, 또는 유효하지 않거나 버전이 불일치하면 `null`.
 */
export function parseAndReconcileSnapshot(
  rawInput: string | Record<string, any>,
  options: ParseSnapshotOptions
): RedDokiaLayoutState | null {
  const {
    storageVersion = '1',
    requireVersionMatch = false,
    baseViews,
    fallbackTreeFactory,
    defaultThemeId,
    showStatusBar,
    defaultActiveGroupId,
    existingState,
    hasDirectDynamicComponent,
    onCleanupViewId
  } = options;

  try {
    const parsed =
      typeof rawInput === 'string' ? JSON.parse(rawInput) : rawInput;
    if (!parsed || typeof parsed !== 'object') return null;

    const {
      rootGrid: parsedRootGrid,
      version: parsedVersion,
      runtimeViews: parsedRuntimeViews,
      floatingGroups: parsedFloatingGroups,
      themeId: parsedThemeId,
      edgeBars: parsedEdgeBars,
      edgeDrawerSlots: parsedEdgeDrawerSlots,
      statusBarVisible: parsedStatusBarVisible,
      activeGroupId: parsedActiveGroupId
    } = parsed;

    const targetVersion = String(storageVersion);

    if (parsedRootGrid && typeof parsedRootGrid === 'object') {
      const savedVersion = String(parsedVersion ?? '1');
      if (requireVersionMatch && savedVersion !== targetVersion) {
        return null;
      }

      if (parsedRootGrid.type !== 'split') return null;
      const normalizedRestored = normalizeTree(
        parsedRootGrid as SplitNode,
        true,
        fallbackTreeFactory
      );
      const restoredTree =
        normalizedRestored && normalizedRestored.type === 'split'
          ? normalizedRestored
          : null;
      if (!restoredTree) return null;

      const validViewIds = new Set<string>(Object.keys(baseViews));
      let sanitizedRuntimeViews:
        | Record<string, RedDokiaViewMetadataPatch>
        | undefined;

      // Accept runtime view patches only when backed by a registered base view, template, or dynamic component
      if (parsedRuntimeViews && typeof parsedRuntimeViews === 'object') {
        for (const vId in parsedRuntimeViews) {
          const patch = parsedRuntimeViews[vId] as
            | RedDokiaViewMetadataPatch
            | undefined;
          if (!patch) continue;
          const isBaseView = Boolean(baseViews[vId]);
          const hasValidTemplate = Boolean(
            patch.templateId && baseViews[patch.templateId]
          );
          const hasDirectComp = Boolean(
            hasDirectDynamicComponent && hasDirectDynamicComponent(vId)
          );
          if (isBaseView || hasValidTemplate || hasDirectComp) {
            if (!sanitizedRuntimeViews) sanitizedRuntimeViews = {};
            const cleanPatch: RedDokiaViewMetadataPatch = { ...patch };
            if (
              cleanPatch.icon !== undefined &&
              typeof cleanPatch.icon !== 'string'
            ) {
              delete cleanPatch.icon;
            }
            sanitizedRuntimeViews[vId] = cleanPatch;
            validViewIds.add(vId);
          }
        }
      }

      const reconciledTree = reconcileRestoredTree(
        restoredTree,
        validViewIds,
        fallbackTreeFactory
      );

      let restoredFloating: RedDokiaFloatingGroup[] | undefined;
      if (Array.isArray(parsedFloatingGroups)) {
        const cleanFloating: RedDokiaFloatingGroup[] = [];
        for (let i = 0; i < parsedFloatingGroups.length; i++) {
          const fg = parsedFloatingGroups[i] as RedDokiaFloatingGroup;
          if (!fg || !Array.isArray(fg.views)) continue;
          const validFgViews = fg.views.filter(v => validViewIds.has(v));
          if (validFgViews.length > 0) {
            cleanFloating.push({
              ...fg,
              views: validFgViews,
              activeViewId:
                fg.activeViewId && validFgViews.includes(fg.activeViewId)
                  ? fg.activeViewId
                  : validFgViews[0]
            });
          }
        }
        if (cleanFloating.length > 0) {
          restoredFloating = cleanFloating;
        }
      }

      return {
        themeId:
          parsedThemeId ||
          existingState?.themeId ||
          defaultThemeId,
        edgeBars: {
          left: Boolean(
            parsedEdgeBars?.left ?? existingState?.edgeBars?.left ?? true
          ),
          right: Boolean(
            parsedEdgeBars?.right ?? existingState?.edgeBars?.right ?? true
          )
        },
        edgeDrawerSlots:
          parsedEdgeDrawerSlots && typeof parsedEdgeDrawerSlots === 'object'
            ? { ...parsedEdgeDrawerSlots }
            : existingState?.edgeDrawerSlots,
        statusBarVisible:
          typeof parsedStatusBarVisible === 'boolean'
            ? parsedStatusBarVisible
            : existingState?.statusBarVisible ?? showStatusBar,
        activeGroupId:
          parsedActiveGroupId ||
          existingState?.activeGroupId ||
          defaultActiveGroupId,
        maximizedGroupId: null,
        rootGrid: reconciledTree,
        floatingGroups: restoredFloating,
        runtimeViews: sanitizedRuntimeViews
          ? pruneClosedDynamicViews(
              reconciledTree,
              sanitizedRuntimeViews,
              restoredFloating,
              baseViews,
              onCleanupViewId
            )
          : undefined
      };
    }
  } catch {
    // Ignore invalid JSON
  }
  return null;
}
