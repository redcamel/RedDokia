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
    descSuffix: '로 내장 메뉴·툴팁과 탭 제목을 실시간 전환합니다.',
    hint: '언어를 전환한 뒤 탭 헤더를 우클릭해 번역된 메뉴 항목을 확인해 보세요.',
  },
  en: {
    contentTabTitle: 'Locale & i18n',
    selectorTabTitle: 'Language',
    heading: 'Language',
    activeLabel: 'Active locale',
    descSuffix: ' switches built-in menus, tooltips, and tab titles at runtime.',
    hint: 'Try switching languages and right-clicking a tab header to see localized menu items.',
  },
  ja: {
    contentTabTitle: 'ロケール & 多言語',
    selectorTabTitle: '言語選択',
    heading: '言語選択',
    activeLabel: '現在のロケール',
    descSuffix: ' で組み込みメニュー・ツールチップ・タブタイトルを即座に切り替えます。',
    hint: '言語を切り替えてタブヘッダーを右クリックし、翻訳されたメニュー項目を確認してみてください。',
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
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ copy.heading }}</h3>
    <p style="margin: 0 0 12px; opacity: 0.85">
      {{ copy.activeLabel }}: <code>{{ activeLocale }}</code>.
      <code>controller.setLocale()</code>{{ copy.descSuffix }}
    </p>

    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px">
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

    <p style="margin: 0; font-size: 14px; opacity: 0.65">{{ copy.hint }}</p>
  </div>
</template>
