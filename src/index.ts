/**
 * Main framework-neutral package entry point for RedDokia (`reddokia`).
 * Automatically injects core scoped styles and exports the Zero-Dependency Core DOM Engine (`RedDokia`) along with all public types and built-in SVG icon helpers. For framework adapters, use `reddokia/react`, `reddokia/vue`, or `reddokia/svelte`.
 * @ko RedDokia(`reddokia`) 프레임워크 중립 메인 패키지 엔트리 포인트입니다. 코어 스코프 스타일을 자동 적용하며 무의존성 코어 DOM 엔진(`RedDokia`)과 공개 타입, 내장 SVG 아이콘 유틸리티를 내보냅니다. 프레임워크 래퍼는 `reddokia/react`, `reddokia/vue`, `reddokia/svelte` 서브패스를 사용하세요.
 *
 * @packageDocumentation
 */

import './core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from './core/styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export { RedDokia } from './core/RedDokiaEngine';
export * from './core/publicApi';
