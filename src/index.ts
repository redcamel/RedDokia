/**
 * Framework-neutral main entry point for `reddokia`.
 * Automatically injects scoped core styles and exports the `RedDokia` DOM engine, public types, and built-in SVG icon helpers. For framework adapters, import from `reddokia/react`, `reddokia/vue`, or `reddokia/svelte`.
 * @ko `reddokia`의 프레임워크 중립 메인 엔트리 포인트입니다. 스코프된 코어 스타일을 자동 주입하며 `RedDokia` DOM 엔진, 공개 타입, 내장 SVG 아이콘 헬퍼를 내보냅니다. 프레임워크 어댑터는 `reddokia/react`, `reddokia/vue`, `reddokia/svelte`를 사용하세요.
 *
 * @packageDocumentation
 */

import './core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from './core/styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export { RedDokia } from './core/RedDokiaEngine';
export * from './core/publicApi';
