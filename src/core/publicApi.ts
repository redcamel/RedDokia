/**
 * Curated user-facing core API barrel shared across `reddokia`, `reddokia/react`, `reddokia/vue`, and `reddokia/svelte`.
 * Exposes public TypeScript types, built-in themes, built-in locale dictionaries, style injection helper, and public view icon names without leaking low-level internal tree/solver/hit-test functions.
 *
 * @ko `reddokia`, `reddokia/react`, `reddokia/vue`, `reddokia/svelte` 등 사용자용 엔트리에서 공통으로 재노출하는 핵심 Public API 배럴입니다. 내부 저수준 트리/기하/히트테스트 함수를 노출하지 않고 공개 타입, 내장 테마, 다국어 사전, 스타일 주입 헬퍼 및 아이콘 이름 목록만 깔끔하게 제공합니다.
 *
 * @packageDocumentation
 */

export * from './types';
export * from './themes';
export * from './locales';
export {
  REDDOKIA_VIEW_ICON_NAMES,
  RedDokiaIcons,
  type RedDokiaIconName,
} from './icons/svgRegistry';
export {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles,
} from './styles/ensureRedDokiaStyles';
