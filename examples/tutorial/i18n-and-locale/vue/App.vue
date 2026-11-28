<!--
  [EN] Switches built-in UI locales (`ko` / `en` / `ja`) via `controller.setLocale()` and applies per-locale string overrides via `localeStrings`.
  [KO] `controller.setLocale()`로 내장 언어(`ko`/`en`/`ja`)를 전환하고 `localeStrings`로 언어별 UI 문구를 개별 오버라이드합니다.
-->
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const localeStrings = {
  ko: { closeTabTooltip: '탭 닫기 (Custom)' },
  en: { closeTabTooltip: 'Close Tab (Custom)' },
  ja: { closeTabTooltip: 'タブを閉じる (Custom)' },
};
</script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    locale="ko"
    :locale-strings="localeStrings"
  />
</template>
