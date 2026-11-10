import React, { useCallback, useState } from 'react';
import type {
  LayoutNode,
  Rect,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaLocaleStrings,
  RedDokiaPopoutWindow,
  RedDokiaViewSpec,
  SplitNode
} from '../../core/types';
import {
  closeViewByIdInTree,
  extractGroupViewsForFloatingInTree,
  openViewInDocumentGroupInTree,
  resolveNextActiveViewByMru
} from '../../core/treeOps';
import { normalizeFloatingZOrders } from './useFloatingWindowHandlers';

/**
 * Parameters for the {@link useFloatingAndPopoutActions} hook.
 * @ko {@link useFloatingAndPopoutActions} 훅에 전달되는 파라미터 인터페이스입니다.
 */
export interface UseFloatingAndPopoutActionsParams {
  containerSize: { width: number; height: number };
  views: Record<string, RedDokiaViewSpec>;
  /**
   * Mutable ref tracking most-recently-used view IDs for fallback tab activation.
   * @ko 탭 제거 시 다음 활성 탭을 결정하기 위해 최근 사용(MRU) 뷰 ID 목록을 보관하는 ref입니다.
   */
  mruViewsRef: React.MutableRefObject<string[]>;
  recordMruView: (viewId: string | null | undefined) => void;
  fallbackTreeFactory: () => SplitNode;
  setLayoutState: React.Dispatch<React.SetStateAction<RedDokiaLayoutState>>;
  showToast: (msg: string) => void;
  localeStrings?: RedDokiaLocaleStrings;
}

/**
 * Removes a target view from an immutable list of pop-out windows and resolves the next active tab via MRU order.
 * @ko 팝아웃 창 목록에서 특정 뷰를 불변 방식으로 제거하고 MRU 순서에 따라 다음 활성 탭을 결정합니다.
 *
 * @param popoutList - Current list of active pop-out window descriptors.
 * @ko @param popoutList - 현재 열려 있는 팝아웃 창 디스크립터 목록입니다.
 * @param viewId - Identifier of the view to remove.
 * @ko @param viewId - 제거할 대상 뷰 ID입니다.
 * @param mruViews - Optional most-recently-used view ID history for active tab fallback.
 * @ko @param mruViews - 대체 활성 탭 선택에 참조할 선택적 최근 사용(MRU) 뷰 ID 배열입니다.
 * @returns Updated list of pop-out windows with empty windows pruned.
 * @ko @returns 대상 뷰가 제거되고 빈 창이 정리된 새 팝아웃 창 배열을 반환합니다.
 */
export function removeViewFromPopoutWindows(
  popoutList: readonly RedDokiaPopoutWindow[],
  viewId: string,
  mruViews?: readonly string[]
): RedDokiaPopoutWindow[] {
  if (!popoutList || popoutList.length === 0) return [];
  const next: RedDokiaPopoutWindow[] = [];
  for (let i = 0; i < popoutList.length; i++) {
    const pw = popoutList[i];
    if (pw.views && pw.views.length > 0) {
      if (!pw.views.includes(viewId)) {
        next.push(pw);
        continue;
      }
      const idx = pw.views.indexOf(viewId);
      const remaining = pw.views.filter(v => v !== viewId);
      if (remaining.length > 0) {
        const nextActive =
          pw.viewId !== viewId && remaining.includes(pw.viewId)
            ? pw.viewId
            : resolveNextActiveViewByMru(remaining, idx, mruViews) ||
              remaining[0];
        next.push({
          ...pw,
          viewId: nextActive,
          views: remaining
        });
      }
    } else if (pw.viewId !== viewId) {
      next.push(pw);
    }
  }
  return next;
}

/**
 * Reconciles active pop-out windows against the main grid and floating groups so no view is mounted in two places simultaneously.
 * @ko 동일한 뷰가 메인 그리드·플로팅 창과 팝아웃 창에 중복 마운트되지 않도록 팝아웃 창 목록을 정합성 있게 조정합니다.
 *
 * @param popoutList - Current pop-out window descriptors.
 * @ko @param popoutList - 현재 팝아웃 창 디스크립터 목록입니다.
 * @param rootGrid - Root layout node of the main docking grid.
 * @ko @param rootGrid - 메인 도킹 그리드의 루트 레이아웃 노드입니다.
 * @param floatingGroups - Optional in-canvas floating window groups.
 * @ko @param floatingGroups - 선택적 인캔버스 플로팅 창 그룹 목록입니다.
 * @param mruViews - Optional MRU view ID list used when updating multi-tab pop-outs.
 * @ko @param mruViews - 다중 탭 팝아웃의 활성 탭 갱신 시 사용할 선택적 MRU 뷰 ID 목록입니다.
 * @returns Reconciled pop-out window list, or the original reference if no overlap exists.
 * @ko @returns 중복 뷰가 정리된 팝아웃 창 목록을 반환하며, 충돌이 없으면 기존 배열 참조를 그대로 반환합니다.
 */
export function reconcilePopoutWindowsWithLayout(
  popoutList: readonly RedDokiaPopoutWindow[],
  rootGrid: LayoutNode,
  floatingGroups?: readonly RedDokiaFloatingGroup[],
  mruViews?: readonly string[]
): RedDokiaPopoutWindow[] {
  if (!popoutList || popoutList.length === 0) {
    return popoutList as RedDokiaPopoutWindow[];
  }
  const inMainSet = new Set<string>();
  function scan(node: LayoutNode) {
    if (node.type === 'group') {
      for (let i = 0; i < node.views.length; i++) {
        inMainSet.add(node.views[i]);
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        scan(node.children[i]);
      }
    }
  }
  scan(rootGrid);
  if (floatingGroups) {
    for (let i = 0; i < floatingGroups.length; i++) {
      const fg = floatingGroups[i];
      for (let j = 0; j < fg.views.length; j++) {
        inMainSet.add(fg.views[j]);
      }
    }
  }

  let reconciled: RedDokiaPopoutWindow[] | null = null;
  for (let i = 0; i < popoutList.length; i++) {
    const pw = popoutList[i];
    if (pw.views && pw.views.length > 0) {
      for (let j = 0; j < pw.views.length; j++) {
        const vId = pw.views[j];
        if (inMainSet.has(vId)) {
          reconciled = removeViewFromPopoutWindows(
            reconciled || popoutList,
            vId,
            mruViews
          );
        }
      }
    } else if (inMainSet.has(pw.viewId)) {
      reconciled = removeViewFromPopoutWindows(
        reconciled || popoutList,
        pw.viewId,
        mruViews
      );
    }
  }
  return reconciled || (popoutList as RedDokiaPopoutWindow[]);
}

/**
 * Manages state transitions for in-canvas floating windows and external browser pop-out windows.
 * @ko 인캔버스 플로팅 창과 외부 브라우저 팝아웃 창의 분리·복귀·접기·최대화 상태 전환을 관리하는 훅입니다.
 *
 * @remarks
 * Preserves persistent view host instances across grid, floating, and pop-out transitions so stateful canvases and editors are not unmounted.
 * @ko @remarks
 * 그리드, 플로팅 창, 브라우저 팝아웃 창 간 이동 시 뷰 호스트 인스턴스를 유지하여 상태를 가진 캔버스나 에디터가 언마운트되지 않도록 보장합니다.
 *
 * @param params - Container dimensions, MRU tracking helpers, and layout state setters.
 * @ko @param params - 컨테이너 크기, MRU 추적 헬퍼 및 레이아웃 상태 변경 콜백 객체입니다.
 * @returns Pop-out window state and action callbacks for floating and pop-out lifecycle operations.
 * @ko @returns 팝아웃 창 상태 배열과 플로팅·팝아웃 생명주기 제어 액션 함수들을 반환합니다.
 */
export function useFloatingAndPopoutActions({
  containerSize,
  views,
  mruViewsRef,
  recordMruView,
  fallbackTreeFactory,
  setLayoutState,
  showToast,
  localeStrings
}: UseFloatingAndPopoutActionsParams) {
  const [popoutWindows, setPopoutWindows] = useState<RedDokiaPopoutWindow[]>([]);

  const removeViewFromPopoutList = useCallback(
    (viewId: string) => {
      setPopoutWindows(prev =>
        removeViewFromPopoutWindows(prev, viewId, mruViewsRef.current)
      );
    },
    [mruViewsRef]
  );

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
      removeViewFromPopoutList(viewId);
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
        `'${views[viewId]?.title || viewId}' — ${
          localeStrings?.toastTabFloated ||
          '탭이 Zero-Unmount 플로팅 창으로 분리되었습니다.'
        }`
      );
    },
    [
      containerSize,
      fallbackTreeFactory,
      localeStrings?.toastTabFloated,
      removeViewFromFloatingList,
      removeViewFromPopoutList,
      setLayoutState,
      showToast,
      views
    ]
  );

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
          `'${groupId}' — ${
            localeStrings?.toastGroupFloated ||
            '그룹 전체가 Zero-Unmount 플로팅 창으로 분리되었습니다.'
          }`
        );
      }
      return createdFloatingId;
    },
    [
      containerSize,
      fallbackTreeFactory,
      localeStrings?.toastGroupFloated,
      removeViewFromFloatingList,
      setLayoutState,
      showToast
    ]
  );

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
        const filtered = removeViewFromPopoutWindows(
          prev,
          viewId,
          mruViewsRef.current
        );
        const popoutId = `popout-${Date.now().toString(36).slice(-4)}-${viewId}`;
        return [
          ...filtered,
          { id: popoutId, viewId, views: [viewId], width: w, height: h }
        ];
      });
      showToast(
        `'${views[viewId]?.title || viewId}' — ${
          localeStrings?.toastTabPoppedOut ||
          '탭이 별도 OS 브라우저 팝아웃 창으로 분리되었습니다.'
        }`
      );
    },
    [
      fallbackTreeFactory,
      localeStrings?.toastTabPoppedOut,
      mruViewsRef,
      removeViewFromFloatingList,
      setLayoutState,
      showToast,
      views
    ]
  );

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
        const popoutId = `popout-grp-${Date.now().toString(36).slice(-4)}-${repId}`;
        setPopoutWindows(prev => {
          let filtered = prev;
          for (let i = 0; i < allIds.length; i++) {
            filtered = removeViewFromPopoutWindows(
              filtered,
              allIds[i],
              mruViewsRef.current
            );
          }
          return [
            ...filtered,
            { id: popoutId, viewId: repId, views: allIds, width: w, height: h }
          ];
        });
        showToast(
          `'${groupId}' (${allIds.length}) — ${
            localeStrings?.toastGroupPoppedOut ||
            '그룹이 다중 탭 OS 브라우저 팝아웃 창으로 분리되었습니다.'
          }`
        );
      }
    },
    [
      fallbackTreeFactory,
      localeStrings?.toastGroupPoppedOut,
      mruViewsRef,
      setLayoutState,
      showToast
    ]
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
    removeViewFromPopoutList,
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
