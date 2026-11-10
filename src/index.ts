/**
 * Main framework-neutral package entry point for RedDokia (`reddokia`).
 * Automatically injects core scoped styles and exports the Zero-Dependency Vanilla DOM Engine (`createRedDokia`, `RedDokiaEngine`) along with all core types, themes, locales, and layout utilities. For framework adapters, use `reddokia/react`, `reddokia/vue`, or `reddokia/svelte`.
 * @ko RedDokia(`reddokia`) 프레임워크 중립 메인 패키지 엔트리 포인트입니다. 코어 스코프 스타일을 자동 적용하며 무의존성 바닐라 DOM 엔진(`createRedDokia`, `RedDokiaEngine`), 코어 타입, 테마, 다국어 사전 및 레이아웃 유틸리티를 내보냅니다. 프레임워크 래퍼는 `reddokia/react`, `reddokia/vue`, `reddokia/svelte` 서브패스를 사용하세요.
 *
 * @packageDocumentation
 */

import './core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from './core/styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export * from './core';
export * from './vanilla';
