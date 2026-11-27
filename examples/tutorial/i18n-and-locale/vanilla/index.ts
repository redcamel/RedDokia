/**
 * [EN] Switches built-in UI locales (`en` / `ko`) via `controller.setLocale()` and overrides strings via `localeStrings`.
 * [KO] `controller.setLocale()`로 내장 언어(`en`/`ko`)를 전환하고 `localeStrings`로 개별 UI 문구를 덮어씁니다.
 */
import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export const dock = new RedDokia(document.getElementById('app')!, {
  views: viewsSchema,
  layout: layoutSchema,
  locale: 'ko',
  // [EN] Overrides individual UI labels/tooltips on top of the active built-in locale
  // [KO] 현재 활성 내장 언어 사전 위에 특정 UI 문구만 개별 오버라이드합니다
  localeStrings: {
    closeTabTooltip: '탭 닫기 (Custom)',
  },
});
