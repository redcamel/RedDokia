import React, { useCallback, useState } from 'react';
import type {
  Rect,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaPopoutWindow,
  RedDokiaViewSpec,
  SplitNode
} from '../types';
import {
  closeViewByIdInTree,
  extractGroupViewsForFloatingInTree,
  openViewInDocumentGroupInTree,
  resolveNextActiveViewByMru
} from '../core/treeOps';
import { normalizeFloatingZOrders } from './useFloatingWindowHandlers';

export interface UseFloatingAndPopoutActionsParams {
  containerSize: { width: number; height: number };
  views: Record<string, RedDokiaViewSpec>;
  mruViewsRef: React.MutableRefObject<string[]>;
  recordMruView: (viewId: string | null | undefined) => void;
  fallbackTreeFactory: () => SplitNode;
  setLayoutState: React.Dispatch<React.SetStateAction<RedDokiaLayoutState>>;
  showToast: (msg: string) => void;
}

/**
 * SPEC 46, SPEC 47, SPEC 49: 플로팅 창(단일 탭/그룹 전체 분리, Roll-up, Maximize) 및 네이티브 팝아웃 윈도우 액션 전담 훅
 */
export function useFloatingAndPopoutActions({
  containerSize,
  views,
  mruViewsRef,
  recordMruView,
  fallbackTreeFactory,
  setLayoutState,
  showToast
}: UseFloatingAndPopoutActionsParams) {
  const [popoutWindows, setPopoutWindows] = useState<RedDokiaPopoutWindow[]>([]);

  const removeViewFromFloatingList = useCallback(
    (
      floatingList: RedDokiaFloatingGroup[] | undefined,
      viewId: string
    ): RedDokiaFloatingGroup[] | undefined => {
      if (!floatingList || floatingList.length === 0) return undefined;
      const next: RedDokiaFloatingGroup[] = [];
      for (let i = 0; i < floatingList.length; i++) {
        const fg = floatingList[i];
        if (!fg.views.includes(viewId)) {
          next.push(fg);
          continue;
        }
        const idx = fg.views.indexOf(viewId);
        const filtered = fg.views.filter(v => v !== viewId);
        if (filtered.length > 0) {
          next.push({
            ...fg,
            views: filtered,
            activeViewId:
              fg.activeViewId === viewId
                ? resolveNextActiveViewByMru(
                    filtered,
                    idx,
                    mruViewsRef.current
                  )
                : fg.activeViewId
          });
        }
      }
      return next.length > 0 ? normalizeFloatingZOrders(next) : undefined;
    },
    [mruViewsRef]
  );

  const floatView = useCallback(
    (viewId: string, rect?: Partial<Rect>) => {
      setPopoutWindows(prev => prev.filter(p => p.viewId !== viewId));
      setLayoutState(prev => {
        const cleanedFloating =
          removeViewFromFloatingList(prev.floatingGroups, viewId) || [];
        const nextRoot = closeViewByIdInTree(
          prev.rootGrid,
          viewId,
          fallbackTreeFactory
        );
        let maxZ = 0;
        for (let i = 0; i < cleanedFloating.length; i++) {
          if (cleanedFloating[i].zOrder > maxZ) {
            maxZ = cleanedFloating[i].zOrder;
          }
        }
        const w = Math.max(
          260,
          rect?.width || Math.round(containerSize.width * 0.42)
        );
        const h = Math.max(
          200,
          rect?.height || Math.round(containerSize.height * 0.46)
        );
        const offsetStep = (cleanedFloating.length % 5) * 26;
        const top =
          rect?.top ??
          Math.max(
            24,
            Math.round((containerSize.height - h) * 0.25) + offsetStep
          );
        const left =
          rect?.left ??
          Math.max(
            24,
            Math.round((containerSize.width - w) * 0.5) + offsetStep
          );

        const newId = `float-${Date.now().toString(36).slice(-4)}`;
        const newFg: RedDokiaFloatingGroup = {
          id: newId,
          top,
          left,
          width: w,
          height: h,
          views: [viewId],
          activeViewId: viewId,
          zOrder: maxZ + 1
        };

        return {
          ...prev,
          activeGroupId: newId,
          maximizedGroupId: null,
          rootGrid: nextRoot,
          floatingGroups: normalizeFloatingZOrders(
            [...cleanedFloating, newFg],
            newId
          )
        };
      });
      showToast(
        `'${views[viewId]?.title || viewId}' 탭이 Zero-Unmount 플로팅 창으로 분리되었습니다.`
      );
    },
    [
      containerSize,
      fallbackTreeFactory,
      removeViewFromFloatingList,
      setLayoutState,
      showToast,
      views
    ]
  );

  // SPEC 46: 그룹 전체 플로팅 분리 (Group Tear-off Float)
  const floatGroup = useCallback(
    (groupId: string, rect?: Partial<Rect>): string | null => {
      let createdFloatingId: string | null = null;
      setLayoutState(prev => {
        const extracted = extractGroupViewsForFloatingInTree(
          prev.rootGrid,
          groupId,
          fallbackTreeFactory
        );
        if (extracted.extractedViews.length === 0) return prev;

        let cleanedFloating = prev.floatingGroups || [];
        for (let i = 0; i < extracted.extractedViews.length; i++) {
          cleanedFloating =
            removeViewFromFloatingList(
              cleanedFloating,
              extracted.extractedViews[i]
            ) || [];
        }

        let maxZ = 0;
        for (let i = 0; i < cleanedFloating.length; i++) {
          if (cleanedFloating[i].zOrder > maxZ) {
            maxZ = cleanedFloating[i].zOrder;
          }
        }

        const w = Math.max(
          280,
          rect?.width || Math.round(containerSize.width * 0.45)
        );
        const h = Math.max(
          220,
          rect?.height || Math.round(containerSize.height * 0.48)
        );
        const offsetStep = (cleanedFloating.length % 5) * 26;
        const top =
          rect?.top ??
          Math.max(
            24,
            Math.round((containerSize.height - h) * 0.25) + offsetStep
          );
        const left =
          rect?.left ??
          Math.max(
            24,
            Math.round((containerSize.width - w) * 0.5) + offsetStep
          );

        const fgId = `float-grp-${Date.now().toString(36).slice(-4)}`;
        createdFloatingId = fgId;

        const newFg: RedDokiaFloatingGroup = {
          id: fgId,
          top,
          left,
          width: w,
          height: h,
          views: extracted.extractedViews,
          activeViewId:
            extracted.extractedActiveViewId ||
            extracted.extractedViews[0] ||
            null,
          zOrder: maxZ + 1
        };

        return {
          ...prev,
          activeGroupId: fgId,
          maximizedGroupId: null,
          rootGrid: extracted.rootGrid,
          floatingGroups: normalizeFloatingZOrders(
            [...cleanedFloating, newFg],
            fgId
          )
        };
      });
      if (createdFloatingId) {
        showToast(
          `'${groupId}' 그룹 전체가 Zero-Unmount 플로팅 창으로 분리되었습니다.`
        );
      }
      return createdFloatingId;
    },
    [
      containerSize,
      fallbackTreeFactory,
      removeViewFromFloatingList,
      setLayoutState,
      showToast
    ]
  );

  // SPEC 52: 다중 탭 플로팅 창 전체를 한 번에 문서 그리드 그룹으로 복귀 (Re-dock All)
  const redockFloatingGroup = useCallback(
    (floatingId: string, preferredGroupId?: string) => {
      setLayoutState(prev => {
        if (!prev.floatingGroups) return prev;
        const targetFg = prev.floatingGroups.find(fg => fg.id === floatingId);
        if (!targetFg || targetFg.views.length === 0) return prev;

        let nextRoot = prev.rootGrid;
        let lastActiveGroupId = prev.activeGroupId;
        for (let i = 0; i < targetFg.views.length; i++) {
          const vId = targetFg.views[i];
          const res = openViewInDocumentGroupInTree(
            nextRoot,
            vId,
            fallbackTreeFactory,
            preferredGroupId
          );
          nextRoot = res.rootGrid;
          if (res.activeGroupId) {
            lastActiveGroupId = res.activeGroupId;
          }
        }
        if (
          targetFg.activeViewId &&
          targetFg.views.includes(targetFg.activeViewId)
        ) {
          const resActive = openViewInDocumentGroupInTree(
            nextRoot,
            targetFg.activeViewId,
            fallbackTreeFactory,
            lastActiveGroupId
          );
          nextRoot = resActive.rootGrid;
          if (resActive.activeGroupId) {
            lastActiveGroupId = resActive.activeGroupId;
          }
        }

        const remainingFloating = prev.floatingGroups.filter(
          fg => fg.id !== floatingId
        );
        return {
          ...prev,
          activeGroupId: lastActiveGroupId,
          rootGrid: nextRoot,
          floatingGroups:
            remainingFloating.length > 0
              ? normalizeFloatingZOrders(remainingFloating)
              : undefined
        };
      });
    },
    [fallbackTreeFactory, setLayoutState]
  );

  // SPEC 47: 플로팅 윈도우 Roll-up (타이틀바만 남기고 접기/펼치기)
  const toggleFloatingCollapse = useCallback(
    (floatingId: string) => {
      setLayoutState(prev => {
        if (!prev.floatingGroups) return prev;
        return {
          ...prev,
          floatingGroups: prev.floatingGroups.map(fg =>
            fg.id === floatingId
              ? { ...fg, collapsed: !fg.collapsed, maximized: false }
              : fg
          )
        };
      });
    },
    [setLayoutState]
  );

  // SPEC 47: 플로팅 윈도우 최대화 / 복원 (Maximize / Restore)
  const toggleFloatingMaximize = useCallback(
    (floatingId: string) => {
      setLayoutState(prev => {
        if (!prev.floatingGroups) return prev;
        return {
          ...prev,
          floatingGroups: prev.floatingGroups.map(fg => {
            if (fg.id !== floatingId) return fg;
            if (fg.maximized) {
              const r = fg.restoreRect;
              return {
                ...fg,
                maximized: false,
                top: r ? r.top : fg.top,
                left: r ? r.left : fg.left,
                width: r ? r.width : fg.width,
                height: r ? r.height : fg.height
              };
            }
            return {
              ...fg,
              maximized: true,
              collapsed: false,
              restoreRect: {
                top: fg.top,
                left: fg.left,
                width: fg.width,
                height: fg.height
              }
            };
          })
        };
      });
    },
    [setLayoutState]
  );

  const popoutView = useCallback(
    (viewId: string, rect?: Partial<Rect>) => {
      const w = Math.max(360, rect?.width || 680);
      const h = Math.max(260, rect?.height || 500);
      setLayoutState(prev => {
        const nextFloating = removeViewFromFloatingList(
          prev.floatingGroups,
          viewId
        );
        const nextRoot = closeViewByIdInTree(
          prev.rootGrid,
          viewId,
          fallbackTreeFactory
        );
        return {
          ...prev,
          maximizedGroupId: null,
          rootGrid: nextRoot,
          floatingGroups: nextFloating
        };
      });
      setPopoutWindows(prev => {
        const filtered = prev.filter(
          p => p.viewId !== viewId && !(p.views && p.views.includes(viewId))
        );
        return [...filtered, { viewId, views: [viewId], width: w, height: h }];
      });
      showToast(
        `'${views[viewId]?.title || viewId}' 탭이 별도 OS 브라우저 팝아웃 창으로 분리되었습니다.`
      );
    },
    [
      fallbackTreeFactory,
      removeViewFromFloatingList,
      setLayoutState,
      showToast,
      views
    ]
  );

  // SPEC 63: 그리드 그룹 또는 다중 탭 플로팅 창 전체를 단일 다중 탭 OS 브라우저 팝아웃 창으로 분리
  const popoutGroup = useCallback(
    (groupId: string, rect?: Partial<Rect>) => {
      const w = Math.max(420, rect?.width || 720);
      const h = Math.max(300, rect?.height || 520);
      let extractedViews: string[] = [];
      let activeViewId: string | null = null;

      setLayoutState(prev => {
        const targetFg = prev.floatingGroups?.find(fg => fg.id === groupId);
        if (targetFg && targetFg.views.length > 0) {
          extractedViews = targetFg.views.slice();
          activeViewId = targetFg.activeViewId || extractedViews[0];
          const remaining = prev.floatingGroups!.filter(fg => fg.id !== groupId);
          return {
            ...prev,
            maximizedGroupId: null,
            floatingGroups:
              remaining.length > 0
                ? normalizeFloatingZOrders(remaining)
                : undefined
          };
        }

        const res = extractGroupViewsForFloatingInTree(
          prev.rootGrid,
          groupId,
          fallbackTreeFactory
        );
        if (res.extractedViews.length === 0) return prev;
        extractedViews = res.extractedViews;
        activeViewId = res.extractedActiveViewId || extractedViews[0];
        return {
          ...prev,
          maximizedGroupId: null,
          rootGrid: res.rootGrid
        };
      });

      if (extractedViews.length > 0 && activeViewId) {
        const repId = activeViewId;
        const allIds = extractedViews.slice();
        setPopoutWindows(prev => {
          const filtered = prev.filter(
            p =>
              !allIds.includes(p.viewId) &&
              !(p.views && p.views.some(v => allIds.includes(v)))
          );
          return [
            ...filtered,
            { viewId: repId, views: allIds, width: w, height: h }
          ];
        });
        showToast(
          `'${groupId}' 그룹(${allIds.length}개 탭)이 다중 탭 OS 브라우저 팝아웃 창으로 분리되었습니다.`
        );
      }
    },
    [fallbackTreeFactory, setLayoutState, showToast]
  );

  const handleActivatePopoutTab = useCallback(
    (currentRepViewId: string, nextViewId: string) => {
      recordMruView(nextViewId);
      setPopoutWindows(prev =>
        prev.map(pw =>
          pw.viewId === currentRepViewId ||
          (pw.views && pw.views.includes(currentRepViewId))
            ? { ...pw, viewId: nextViewId }
            : pw
        )
      );
    },
    [recordMruView]
  );

  const handleActivateFloatingTab = useCallback(
    (floatingId: string, viewId: string) => {
      recordMruView(viewId);
      setLayoutState(prev => ({
        ...prev,
        activeGroupId: floatingId,
        floatingGroups: prev.floatingGroups?.map(item =>
          item.id === floatingId ? { ...item, activeViewId: viewId } : item
        )
      }));
    },
    [recordMruView, setLayoutState]
  );

  return {
    popoutWindows,
    setPopoutWindows,
    removeViewFromFloatingList,
    floatView,
    floatGroup,
    redockFloatingGroup,
    toggleFloatingCollapse,
    toggleFloatingMaximize,
    popoutView,
    popoutGroup,
    handleActivatePopoutTab,
    handleActivateFloatingTab
  };
}
