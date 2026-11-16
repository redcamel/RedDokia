/**
 * Pure TypeScript layout core utilities, types, themes, locales, and icon registries for RedDokia (`reddokia/core`).
 * Includes layout tree operations, constraint geometry solving, dock hit-testing, sash resizing, snapshot serialization, and undo/redo history with zero framework dependencies.
 * @ko RedDokia(`reddokia/core`)의 순수 TypeScript 레이아웃 코어 유틸리티, 타입, 테마, 다국어 사전 및 아이콘 레지스트리 모음입니다. 외부 프레임워크 의존성 없이 레이아웃 트리 연산, 크기 제약 솔버, 도킹 히트 테스트, 분할선 리사이즈, 스냅샷 직렬화 및 실행 취소/다시 실행 히스토리 함수를 제공합니다.
 *
 * @packageDocumentation
 */

export * from './types';
export * from './themes';
export * from './locales';
export {
  REDDOKIA_SVG_ICONS,
  RedDokiaIcons,
  createSvgIconElement,
  isValidViewIconValue,
  type RedDokiaIconName,
  type RedDokiaSvgChildNode,
} from './icons/svgRegistry';
export {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles,
} from './styles/ensureRedDokiaStyles';
export * from './treeOps';
export * from './snapshotSerializer';
export * from './geometrySolver';
export * from './hitTester';
export * from './sashResizeController';
export * from './layoutHistory';
export * from './responsiveCollapse';
export * from './tabScrollErgonomics';
export { RedDokia, type RedDokiaAdapterBridge } from './RedDokiaEngine';
export { RedDokiaStore } from './RedDokiaStore';
