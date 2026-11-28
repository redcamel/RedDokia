<!--
  [EN] Right-hand language selector panel that switches `ko`, `en`, and `ja` via `controller.setLocale()` and updates tab titles.
  [KO] `controller.setLocale()`로 `ko`·`en`·`ja`를 전환하고 탭 제목을 함께 갱신하는 우측 언어 선택 패널입니다.
-->
<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaLocale, RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const SELECTOR_COPY = {
  ko: {
    contentTabTitle: '로케일 & 다국어',
    selectorTabTitle: '언어 선택',
    heading: '언어 선택',
    activeLabel: '현재 로케일',
  },
  en: {
    contentTabTitle: 'Locale & i18n',
    selectorTabTitle: 'Language',
    heading: 'Language',
    activeLabel: 'Active locale',
  },
  ja: {
    contentTabTitle: 'ロケール & 多言語',
    selectorTabTitle: '言語選択',
    heading: '言語選択',
    activeLabel: '現在のロケール',
  },
} as const;

const LOCALE_OPTIONS: ReadonlyArray<{ code: RedDokiaLocale; label: string }> = [
  { code: 'ko', label: '한국어 (ko)' },
  { code: 'en', label: 'English (en)' },
  { code: 'ja', label: '日本語 (ja)' },
];

const activeLocale = computed<RedDokiaLocale>(() => {
  void props.layoutState;
  return props.controller.getLocale();
});
const copy = computed(() => SELECTOR_COPY[activeLocale.value]);

function switchLocale(nextLocale: RedDokiaLocale) {
  const nextCopy = SELECTOR_COPY[nextLocale];
  // [EN] Switch RedDokia built-in context menus, tooltips, and per-locale `localeStrings`
  // [KO] RedDokia 내장 우클릭 메뉴·툴팁 및 언어별 `localeStrings` 즉시 전환
  props.controller.setLocale(nextLocale);
  // [EN] Sync tab header titles with the newly selected language
  // [KO] 새로 선택한 언어에 맞춰 좌·우 탭 헤더 제목도 함께 갱신
  props.controller.updateView('locale-content', {
    title: nextCopy.contentTabTitle,
  });
  props.controller.updateView('locale-controls', {
    title: nextCopy.selectorTabTitle,
  });
}
</script>

<template>
  <div style="padding: 16px">
    <h4 style="margin-top: 0; margin-bottom: 6px">{{ copy.heading }}</h4>
    <p style="margin-top: 0; margin-bottom: 14px; font-size: 14px; opacity: 0.8">
      {{ copy.activeLabel }}: <code>{{ activeLocale }}</code>
    </p>

    <div style="display: flex; flex-wrap: wrap; gap: 8px">
      <button
        v-for="opt in LOCALE_OPTIONS"
        :key="opt.code"
        type="button"
        :style="{
          fontWeight: activeLocale === opt.code ? 700 : 400,
          borderColor: activeLocale === opt.code ? 'var(--rd-accent)' : undefined,
        }"
        @click="switchLocale(opt.code)"
      >
        {{ opt.label }}
      </button>
    </div>
  </div>
</template>
