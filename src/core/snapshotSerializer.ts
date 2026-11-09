import type {
  LayoutNode,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaSerializedSnapshot,
  RedDokiaViewMetadataPatch,
  RedDokiaViewSpec,
  SplitNode
} from '../types';
import {
  deserializeLayoutTree,
  openViewInDocumentGroupInTree,
  reconcileRestoredTree
} from './treeOps';

/**
 * SPEC 15, SPEC 19, SPEC 52: 그리드(`nextRoot`), 플로팅 창(`nextFloatingGroups`), 팝아웃 창(`popoutViewIds`)
 * 어디에도 열려 있지 않은 런타임 동적 뷰 메타데이터를 정리합니다.
 */
export function pruneClosedDynamicViews(
  nextRoot: SplitNode,
  currentRuntimeViews: Record<string, RedDokiaViewMetadataPatch> | undefined,
  nextFloatingGroups: RedDokiaFloatingGroup[] | undefined,
  baseViews: Record<string, RedDokiaViewSpec>,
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
    if (cleanPatch.icon !== undefined && typeof cleanPatch.icon !== 'string') {
      delete cleanPatch.icon;
    }
    result[vId] = cleanPatch;
    hasAny = true;
  }
  return hasAny ? result : undefined;
}

/**
 * 현재 `RedDokiaLayoutState`를 전체 상태 JSON 스냅샷 문자열로 직렬화합니다.
 * SPEC 52: 직렬화 시점에 별도 OS 창으로 팝아웃(`popoutViewIds`)되어 있는 뷰가 있으면
 * 스냅샷 유실을 방지하기 위해 직렬화 트리(`rootGrid`)의 문서 그룹에 자동 병합하여 저장합니다.
 */
export function createSerializedSnapshotJson(
  state: RedDokiaLayoutState,
  fallbackVersion = '1',
  popoutViewIds?: readonly string[],
  fallbackTreeFactory?: () => SplitNode
): string {
  let serializedRoot = state.rootGrid;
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
    version: String(state.version ?? fallbackVersion),
    themeId: state.themeId,
    edgeBars: state.edgeBars,
    edgeDrawerSlots: state.edgeDrawerSlots,
    statusBarVisible: state.statusBarVisible,
    activeGroupId: state.activeGroupId,
    rootGrid: serializedRoot,
    floatingGroups: state.floatingGroups,
    runtimeViews: sanitizeRuntimeViewsForSerialization(state.runtimeViews)
  };
  return JSON.stringify(snapshot, null, 2);
}

export interface ParseSnapshotOptions {
  storageVersion: string;
  requireVersionMatch: boolean;
  baseViews: Record<string, RedDokiaViewSpec>;
  fallbackTreeFactory: () => SplitNode;
  defaultThemeId: string;
  showStatusBar: boolean;
  defaultActiveGroupId: string;
  existingState?: RedDokiaLayoutState;
  hasDirectDynamicComponent?: (viewId: string) => boolean;
  onCleanupViewId?: (viewId: string) => void;
}

/**
 * 전체 스냅샷 JSON(`RedDokiaSerializedSnapshot`)을 파싱하고,
 * 유효한 뷰 ID 집합(`baseViews ∪ validRuntimeViews`)에 맞춰 트리와 플로팅 창을 무손실 복원합니다.
 */
export function parseAndReconcileSnapshot(
  rawInput: string | Record<string, any>,
  options: ParseSnapshotOptions
): RedDokiaLayoutState | null {
  const {
    storageVersion,
    requireVersionMatch,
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

    const targetVersion = String(storageVersion);

    // Case 1: 전체 스냅샷 포맷 (RedDokiaSerializedSnapshot 또는 localStorage 포맷)
    if (parsed.rootGrid && typeof parsed.rootGrid === 'object') {
      const savedVersion = String(parsed.version ?? '1');
      if (requireVersionMatch && savedVersion !== targetVersion) {
        return null;
      }

      const restoredTree = deserializeLayoutTree(
        JSON.stringify(parsed.rootGrid),
        fallbackTreeFactory
      );
      if (!restoredTree) return null;

      const validViewIds = new Set<string>(Object.keys(baseViews));
      let sanitizedRuntimeViews:
        | Record<string, RedDokiaViewMetadataPatch>
        | undefined;

      if (parsed.runtimeViews && typeof parsed.runtimeViews === 'object') {
        for (const vId in parsed.runtimeViews) {
          const patch = parsed.runtimeViews[vId] as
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
      if (Array.isArray(parsed.floatingGroups)) {
        const cleanFloating: RedDokiaFloatingGroup[] = [];
        for (let i = 0; i < parsed.floatingGroups.length; i++) {
          const fg = parsed.floatingGroups[i] as RedDokiaFloatingGroup;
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
        version: targetVersion,
        themeId:
          parsed.themeId ||
          parsed.wsTheme ||
          existingState?.themeId ||
          defaultThemeId,
        edgeBars: parsed.edgeBars ||
          existingState?.edgeBars || {
            left: true,
            right: true,
            bottom: true
          },
        edgeDrawerSlots:
          parsed.edgeDrawerSlots && typeof parsed.edgeDrawerSlots === 'object'
            ? { ...parsed.edgeDrawerSlots }
            : existingState?.edgeDrawerSlots,
        statusBarVisible:
          typeof parsed.statusBarVisible === 'boolean'
            ? parsed.statusBarVisible
            : existingState?.statusBarVisible ?? showStatusBar,
        activeGroupId:
          parsed.activeGroupId ||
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
