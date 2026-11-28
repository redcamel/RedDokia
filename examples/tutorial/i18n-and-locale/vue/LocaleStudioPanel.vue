<!--
  [EN] Switches built-in UI locales (`ko` / `en` / `ja`) via `controller.setLocale()` and updates both panel content and tab title in real time.
  [KO] `controller.setLocale()`로 내장 언어(`ko`/`en`/`ja`)를 전환하고, 패널 본문과 탭 제목을 실시간으로 함께 갱신합니다.
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import type { RedDokiaLocale, RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const LOCALE_COPY = {
  ko: {
    tabTitle: '로케일 & 다국어',
    heading: '실시간 로케일 전환 & 다국어 콘텐츠',
    description:
      '언어를 전환하면 이 패널의 본문과 탭 제목뿐만 아니라 RedDokia 내장 우클릭 컨텍스트 메뉴와 툴팁도 즉시 바뀝니다.',
    activeLabel: '현재 로케일',
    cardTitle: '워크스페이스 상태 요약',
    rows: [
      { label: '문서 상태', value: '모든 변경 사항 저장됨' },
      { label: '닫기 툴팁 재정의', value: '탭 닫기 (Custom)' },
      { label: '탭 우클릭 메뉴', value: '한국어 내장 메뉴 적용 중' },
    ],
    tips: [
      '상단 탭 헤더를 우클릭해 한국어·영어·일본어 컨텍스트 메뉴를 바로 비교해 보세요.',
      '탭의 닫기 버튼(×)에 마우스를 올려 localeStrings.closeTabTooltip 커스텀 툴팁을 확인해 보세요.',
    ],
  },
  en: {
    tabTitle: 'Locale & i18n',
    heading: 'Runtime Locale Switching & Localized Content',
    description:
      'Switching locales immediately updates this panel copy, the tab title, and RedDokia built-in context menus and tooltips.',
    activeLabel: 'Active locale',
    cardTitle: 'Workspace Status Summary',
    rows: [
      { label: 'Document status', value: 'All changes saved' },
      { label: 'Custom close tooltip', value: '탭 닫기 (Custom)' },
      { label: 'Tab context menu', value: 'Using built-in English labels' },
    ],
    tips: [
      'Right-click the tab header above to compare Korean, English, and Japanese context menu labels immediately.',
      'Hover the tab close button (×) to inspect the localeStrings.closeTabTooltip override.',
    ],
  },
  ja: {
    tabTitle: 'ロケール & 多言語',
    heading: 'リアルタイム言語切替 & 多言語コンテンツ',
    description:
      '言語を切り替えると、このパネルの本文やタブタイトルだけでなく、RedDokia 組み込みの右クリックメニューやツールチップも即座に更新されます。',
    activeLabel: '現在のロケール',
    cardTitle: 'ワークスペース状態サマリー',
    rows: [
      { label: 'ドキュメント状態', value: 'すべての変更を保存済み' },
      { label: '閉じるツールチップ上書き', value: '탭 닫기 (Custom)' },
      { label: 'タブ右クリックメニュー', value: '日本語の組み込みメニューを適用中' },
    ],
    tips: [
      '上部のタブヘッダーを右クリックして、韓国語・英語・日本語のコンテキストメニューを比較してみてください。',
      'タブの閉じるボタン(×)にカーソルを合わせて、localeStrings.closeTabTooltip の上書きを確認できます。',
    ],
  },
} as const;

const activeLocale = ref<RedDokiaLocale>(props.controller.getLocale());
const copy = computed(() => LOCALE_COPY[activeLocale.value]);

function switchLocale(nextLocale: RedDokiaLocale) {
  props.controller.setLocale(nextLocale);
  props.controller.updateView(props.viewId, {
    title: LOCALE_COPY[nextLocale].tabTitle,
  });
  activeLocale.value = nextLocale;
}
</script>

<template>
  <div style="padding: 20px">
    <h3 style="margin-top: 0; margin-bottom: 8px">{{ copy.heading }}</h3>
    <p style="margin-top: 0; margin-bottom: 14px; opacity: 0.85; line-height: 1.55">
      {{ copy.description }}
    </p>

    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 16px">
      <button
        type="button"
        :style="{
          fontWeight: activeLocale === 'ko' ? 700 : 400,
          borderColor: activeLocale === 'ko' ? 'var(--rd-accent)' : undefined,
        }"
        @click="switchLocale('ko')"
      >
        한국어 (ko)
      </button>
      <button
        type="button"
        :style="{
          fontWeight: activeLocale === 'en' ? 700 : 400,
          borderColor: activeLocale === 'en' ? 'var(--rd-accent)' : undefined,
        }"
        @click="switchLocale('en')"
      >
        English (en)
      </button>
      <button
        type="button"
        :style="{
          fontWeight: activeLocale === 'ja' ? 700 : 400,
          borderColor: activeLocale === 'ja' ? 'var(--rd-accent)' : undefined,
        }"
        @click="switchLocale('ja')"
      >
        日本語 (ja)
      </button>
      <span style="margin-left: 8px; font-size: 12px; opacity: 0.8">
        {{ copy.activeLabel }}: <code>{{ activeLocale }}</code>
      </span>
    </div>

    <div
      style="
        padding: 12px 14px;
        border-radius: 8px;
        border: 1px solid var(--rd-border);
        background: var(--rd-group-header-bg);
        margin-bottom: 14px;
      "
    >
      <div style="font-weight: 600; font-size: 13px; margin-bottom: 8px">
        {{ copy.cardTitle }}
      </div>
      <div style="display: grid; gap: 6px; font-size: 12.5px">
        <div
          v-for="row in copy.rows"
          :key="row.label"
          style="display: flex; justify-content: space-between; gap: 12px"
        >
          <span style="opacity: 0.75">{{ row.label }}</span>
          <strong>{{ row.value }}</strong>
        </div>
      </div>
    </div>

    <ul style="margin: 0; padding-left: 18px; line-height: 1.65; font-size: 13px">
      <li v-for="tip in copy.tips" :key="tip">{{ tip }}</li>
    </ul>
  </div>
</template>
