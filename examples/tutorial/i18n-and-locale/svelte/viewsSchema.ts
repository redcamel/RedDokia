/**
 * [EN] Switches built-in UI locales (`en` / `ko`) via `controller.setLocale()` and overrides strings via `localeStrings`.
 * [KO] `controller.setLocale()`로 내장 언어(`en`/`ko`)를 전환하고 `localeStrings`로 개별 UI 문구를 덮어씁니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import LocaleStudioPanel from './LocaleStudioPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'locale-studio',
    title: '로케일 & 다국어',
    icon: RedDokiaIcons.Sliders,
    component: LocaleStudioPanel,
  },
];
