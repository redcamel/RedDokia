/**
 * Main framework-neutral package entry point for RedDokia (`reddokia`).
 * Automatically injects core scoped styles and exports the Zero-Dependency Core DOM Engine (`createRedDokia`, `createRedDokiaGrid`, `RedDokiaVanilla`, `RedDokiaEngine`) along with all public types, themes, and locales. For framework adapters, use `reddokia/react`, `reddokia/vue`, or `reddokia/svelte`. For low-level headless layout math, use `reddokia/core`.
 * @ko RedDokia(`reddokia`) 프레임워크 중립 메인 패키지 엔트리 포인트입니다. 코어 스코프 스타일을 자동 적용하며 무의존성 코어 DOM 엔진(`createRedDokia`, `createRedDokiaGrid`, `RedDokiaVanilla`, `RedDokiaEngine`)과 공개 타입, 테마, 다국어 사전을 내보냅니다. 프레임워크 래퍼는 `reddokia/react`, `reddokia/vue`, `reddokia/svelte` 서브패스를, 저수준 레이아웃 연산은 `reddokia/core`를 사용하세요.
 *
 * @packageDocumentation
 */

import './core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from './core/styles/ensureRedDokiaStyles';
import { RedDokiaEngine } from './core/RedDokiaEngine';
import type {
  RedDokiaGridOptions,
  RedDokiaInstance,
  RedDokiaOptions,
} from './core/types';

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

export { RedDokiaEngine } from './core/RedDokiaEngine';
export * from './core/publicApi';
