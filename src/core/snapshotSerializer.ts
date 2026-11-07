import type {
  LayoutNode,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaSerializedSnapshot,
  RedDokiaViewMetadataPatch,
  RedDokiaViewSpec,
  SplitNode
} from '../types';
import { deserializeLayoutTree, reconcileRestoredTree } from './treeOps';

export interface PruneClosedDynamicViewsOptions {
  baseViews: Record<string, RedDokiaViewSpec>;
  onCleanupViewId?: (viewId: string) => void;
}

/**
 * SPEC 15 & SPEC 19: 그리드(`nextRoot`)와 플로팅 창(`nextFloatingGroups`) 어디에도 열려 있지 않은
 * 런타임 동적 뷰 메타데이터를 정리합니다.
 */
export function pruneClosedDynamicViews(
  nextRoot: SplitNode,
  currentRuntimeViews: Record<string, RedDokiaViewMetadataPatch> | undefined,
  nextFloatingGroups: RedDokiaFloatingGroup[] | undefined,
  baseViews: Record<string, RedDokiaViewSpec>,
  onCleanupViewId?: (viewId: string) => void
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

/**
 * 현재 `RedDokiaLayoutState`를 전체 상태 JSON 스냅샷 문자열로 직렬화합니다.
 */
export function createSerializedSnapshotJson(
  state: RedDokiaLayoutState,
  fallbackVersion = '1'
): string {
  const snapshot: RedDokiaSerializedSnapshot = {
    __reddokiaSnapshot: true,
    version: String(state.version ?? fallbackVersion),
    wsTheme: state.wsTheme,
    edgeBars: state.edgeBars,
    statusBarVisible: state.statusBarVisible,
    activeGroupId: state.activeGroupId,
    rootGrid: state.rootGrid,
    floatingGroups: state.floatingGroups,
    runtimeViews: state.runtimeViews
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
 * 전체 스냅샷 JSON(`RedDokiaSerializedSnapshot`) 또는 레거시 단일 `SplitNode` JSON을 파싱하고,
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
            sanitizedRuntimeViews[vId] = patch;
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
        wsTheme: parsed.wsTheme || existingState?.wsTheme || defaultThemeId,
        edgeBars: parsed.edgeBars ||
          existingState?.edgeBars || {
            left: true,
            right: true,
            bottom: true
          },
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

    // Case 2: 레거시 단일 SplitNode 트리 포맷 하위 호환 지원
    if (parsed.type === 'split' && !requireVersionMatch) {
      const restoredTree = deserializeLayoutTree(
        typeof rawInput === 'string' ? rawInput : JSON.stringify(parsed),
        fallbackTreeFactory
      );
      if (!restoredTree) return null;
      const validViewIds = new Set<string>(Object.keys(baseViews));
      const currentRuntime = existingState?.runtimeViews;
      if (currentRuntime) {
        for (const vId in currentRuntime) {
          validViewIds.add(vId);
        }
      }
      const reconciledTree = reconcileRestoredTree(
        restoredTree,
        validViewIds,
        fallbackTreeFactory
      );
      return {
        version: targetVersion,
        wsTheme: existingState?.wsTheme || defaultThemeId,
        edgeBars: existingState?.edgeBars || {
          left: true,
          right: true,
          bottom: true
        },
        statusBarVisible: existingState?.statusBarVisible ?? showStatusBar,
        activeGroupId: existingState?.activeGroupId || defaultActiveGroupId,
        maximizedGroupId: null,
        rootGrid: reconciledTree,
        floatingGroups: existingState?.floatingGroups,
        runtimeViews: pruneClosedDynamicViews(
          reconciledTree,
          currentRuntime,
          existingState?.floatingGroups,
          baseViews,
          onCleanupViewId
        )
      };
    }
  } catch {
    // Ignore invalid JSON
  }
  return null;
}
