/**
 * [EN] Switches built-in UI locales (`ko` / `en` / `ja`) via `controller.setLocale()` and applies per-locale string overrides via `localeStrings`.
 * [KO] `controller.setLocale()`로 내장 언어(`ko`/`en`/`ja`)를 전환하고 `localeStrings`로 언어별 UI 문구를 개별 오버라이드합니다.
 */
import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export const dock = new RedDokia(document.getElementById('app')!, {
  views: viewsSchema,
  layout: layoutSchema,
  locale: 'ko',
  // [EN] Per-locale UI string overrides applied automatically when switching languages
  // [KO] 언어 전환 시 각 로케일에 맞게 자동 적용되는 언어별 UI 문구 오버라이드
  localeStrings: {
    ko: { closeTabTooltip: '탭 닫기 (Custom)' },
    en: { closeTabTooltip: 'Close Tab (Custom)' },
    ja: { closeTabTooltip: 'タブを閉じる (Custom)' },
  },
});
