/**
 * Main package entry point for RedDokia (`reddokia`).
 * Automatically injects core scoped styles and exports React workspace components (`<RedDokia />`, `<RedDokiaGrid />`), the Zero-Dependency Vanilla DOM Engine (`createRedDokia`, `RedDokiaEngine`), controller types, themes, locales, and layout utilities.
 * @ko RedDokia(`reddokia`) 메인 패키지 엔트리 포인트입니다. 코어 스코프 스타일을 자동 적용하며 React 워크스페이스 컴포넌트(`<RedDokia />`, `<RedDokiaGrid />`), 무의존성 바닐라 DOM 엔진(`createRedDokia`, `RedDokiaEngine`), 컨트롤러 타입, 테마, 다국어 사전 및 레이아웃 유틸리티를 내보냅니다.
 *
 * @packageDocumentation
 */

import './styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from './styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles,
} from './styles/ensureRedDokiaStyles';
export * from './types';
export * from './themes';
export * from './locales';
export * from './core';
export {
  REDDOKIA_SVG_ICONS,
  REDDOKIA_VIEW_ICON_NAMES,
  createSvgIconElement,
  isValidViewIconValue,
  type RedDokiaSvgChildNode,
} from './icons/svgRegistry';
export {
  computeMagneticFloatingSnap,
  normalizeFloatingZOrders,
  removeViewFromPopoutWindows,
  reconcilePopoutWindowsWithLayout,
  type MagneticSnapInput,
  type MagneticSnapResult,
} from './engine/interactions/floatingUtils';
export {
  clampContextMenuPosition,
  buildTabContextMenuItems,
  type ContextMenuActionItem,
} from './engine/dom/TabContextMenuDom';
export { formatPopoutStatusLabel } from './engine/dom/StatusBarDom';
export type {
  CustomGroupHeaderSlotRegistration,
  CustomTabSlotRegistration,
} from './engine/dom/GridGroupDom';
export type { CustomIconBridge } from './engine/dom/domUtils';
export {
  RedDokiaStore,
  normalizeEdgeDrawerSlots,
  resolveInitialLayoutTree,
  type RedDokiaStoreListener,
} from './engine/RedDokiaStore';
export { RedDokiaEngine } from './engine/RedDokiaEngine';
export type { RedDokiaAdapterBridge } from './engine/RedDokiaEngine';
export {
  createRedDokia,
  createRedDokiaGrid,
  RedDokiaVanilla,
} from './vanilla';
export { ViewIcon, type ViewIconProps } from './components/ViewIcon';
export { RedDokia } from './components/RedDokia';
export {
  RedDokiaGrid,
  type RedDokiaGridProps,
} from './components/RedDokiaGrid';
