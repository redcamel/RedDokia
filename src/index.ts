/**
 * Main package entry point for RedDokia (`reddokia`).
 * Automatically injects core scoped styles and exports React workspace components (`<RedDokia />`, `<RedDokiaGrid />`), the Zero-Dependency Vanilla DOM Engine (`createRedDokia`, `RedDokiaEngine`), and all core types, themes, locales, and layout utilities.
 * @ko RedDokia(`reddokia`) 메인 패키지 엔트리 포인트입니다. 코어 스코프 스타일을 자동 적용하며 React 워크스페이스 컴포넌트(`<RedDokia />`, `<RedDokiaGrid />`), 무의존성 바닐라 DOM 엔진(`createRedDokia`, `RedDokiaEngine`), 코어 타입, 테마, 다국어 사전 및 레이아웃 유틸리티를 내보냅니다.
 *
 * @packageDocumentation
 */

import './core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from './core/styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export * from './core';
export * from './vanilla';
export * from './react';
