/**
 * Main framework-neutral package entry point for RedDokia (`reddokia`).
 * Automatically injects core scoped styles and exports the Zero-Dependency Vanilla DOM Engine (`createRedDokia`, `createRedDokiaGrid`, `RedDokiaVanilla`, `RedDokiaEngine`) along with all public types, themes, and locales. For framework adapters, use `reddokia/react`, `reddokia/vue`, or `reddokia/svelte`. For low-level headless layout math, use `reddokia/core`.
 * @ko RedDokia(`reddokia`) 프레임워크 중립 메인 패키지 엔트리 포인트입니다. 코어 스코프 스타일을 자동 적용하며 무의존성 바닐라 DOM 엔진(`createRedDokia`, `createRedDokiaGrid`, `RedDokiaVanilla`, `RedDokiaEngine`)과 공개 타입, 테마, 다국어 사전을 내보냅니다. 프레임워크 래퍼는 `reddokia/react`, `reddokia/vue`, `reddokia/svelte` 서브패스를, 저수준 레이아웃 연산은 `reddokia/core`를 사용하세요.
 *
 * @packageDocumentation
 */

export * from './vanilla';
