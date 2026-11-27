/**
 * [EN] Switches built-in UI locales (`en` / `ko`) via `controller.setLocale()` and overrides strings via `localeStrings`.
 * [KO] `controller.setLocale()`로 내장 언어(`en`/`ko`)를 전환하고 `localeStrings`로 개별 UI 문구를 덮어씁니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ContextTestPanel from './ContextTestPanel.svelte';
import LocaleStudioPanel from './LocaleStudioPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'locale-studio',
    title: 'Locale & i18n',
    icon: RedDokiaIcons.Sliders,
    closable: false,
    component: LocaleStudioPanel,
  },
  {
    id: 'context-test',
    title: 'Right-Click Me',
    icon: RedDokiaIcons.FileText,
    component: ContextTestPanel,
  },
];
