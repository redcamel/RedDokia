/**
 * Zero-dependency Vanilla TypeScript / JavaScript entry point for RedDokia (`reddokia/vanilla`).
 * Works in any browser environment (Vanilla JS/TS, Vue 3, Svelte 5, Angular, Solid, Lit, Web Components) without React.
 *
 * @ko React나 외부 UI 라이브러리 의존성 없이 모든 웹 환경(Vanilla JS/TS, Vue 3, Svelte 5, Angular, Solid, Web Components)에서 동일하게 동작하는 `reddokia/vanilla` 엔트리 포인트입니다.
 *
 * @packageDocumentation
 */

import '../core/styles/reddokia-lib.css';
import {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles,
} from '../core/styles/ensureRedDokiaStyles';
import { RedDokiaEngine } from './RedDokiaEngine';
import type {
  RedDokiaGridOptions,
  RedDokiaInstance,
  RedDokiaOptions,
  RedDokiaVanillaGridOptions,
  RedDokiaVanillaOptions,
} from '../core/types';

ensureRedDokiaStyles();

/**
 * Mounts a full-featured RedDokia workbench into a DOM container element with zero external dependencies.
 *
 * @param container - Target host `HTMLElement` where the workbench will be mounted
 * @param options - Workbench configuration options (`views`, `defaultLayout`, `theme`, `presets`, etc.)
 * @returns Active {@link RedDokiaInstance} exposing `controller`, `setOptions`, `getViewHostElement`, and `destroy`
 * @ko 외부 의존성 없이 지정한 DOM 컨테이너(`HTMLElement`)에 풀 기능 RedDokia 워크벤치를 마운트하고 인스턴스 핸들을 반환합니다.
 */
export function createRedDokia(
  container: HTMLElement,
  options: RedDokiaOptions
): RedDokiaInstance {
  return new RedDokiaEngine(container, options);
}

/**
 * Mounts a pure dockable split-grid container (`showTopBar: false`, `showEdgeBars: false`, `showStatusBar: false` by default) into a DOM container element.
 *
 * @param container - Target host `HTMLElement` where the dockable grid will be mounted
 * @param options - Grid configuration options
 * @returns Active {@link RedDokiaInstance}
 * @ko 상단 바·사이드 엣지 바·하단 상태바를 기본적으로 제외한 순수 도킹 분할 그리드를 DOM 컨테이너에 마운트합니다.
 */
export function createRedDokiaGrid(
  container: HTMLElement,
  options: RedDokiaGridOptions
): RedDokiaInstance {
  return new RedDokiaEngine(container, {
    ...options,
    showTopBar: options.showTopBar ?? false,
    showEdgeBars: options.showEdgeBars ?? false,
    showStatusBar: options.showStatusBar ?? false,
  });
}

/**
 * Convenience namespace object for Vanilla JS/TS and CDN/ESM consumers.
 *
 * @ko Vanilla JS/TS 및 ESM 환경에서 네임스페이스 형태로 호출할 수 있는 헬퍼 객체입니다.
 */
export const RedDokiaVanilla = {
  create: createRedDokia,
  grid: createRedDokiaGrid,
  createGrid: createRedDokiaGrid,
} as const;

export { REDDOKIA_STYLE_ELEMENT_ID, ensureRedDokiaStyles };
export { RedDokiaEngine } from './RedDokiaEngine';
export type { RedDokiaAdapterBridge } from './RedDokiaEngine';
export {
  RedDokiaStore,
  normalizeEdgeDrawerSlots,
  resolveInitialLayoutTree,
  type RedDokiaStoreListener,
} from './RedDokiaStore';
export {
  computeMagneticFloatingSnap,
  normalizeFloatingZOrders,
  removeViewFromPopoutWindows,
  reconcilePopoutWindowsWithLayout,
  type MagneticSnapInput,
  type MagneticSnapResult,
} from './interactions/floatingUtils';
export {
  clampContextMenuPosition,
  buildTabContextMenuItems,
  type ContextMenuActionItem,
} from './dom/TabContextMenuDom';
export { formatPopoutStatusLabel } from './dom/StatusBarDom';
export type {
  CustomGroupHeaderSlotRegistration,
  CustomTabSlotRegistration,
} from './dom/GridGroupDom';
export type { CustomIconBridge } from './dom/domUtils';
export type {
  RedDokiaGridOptions,
  RedDokiaOptions,
  RedDokiaVanillaGridOptions,
  RedDokiaVanillaOptions,
};
export * from '../core';
