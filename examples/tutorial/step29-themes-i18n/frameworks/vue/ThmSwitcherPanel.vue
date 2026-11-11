<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `controller` and `layoutState` via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 제어 API(`controller`)와 `layoutState`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">
      Step 29 · CSS-First Themes &amp; Runtime i18n
    </div>
    <div class="rd-panel-row">
      <!--
        [EN] Switch between dark and light CSS variable themes
        [KO] 다크/라이트 CSS 변수 테마 즉시 전환
      -->
      <button
        type="button"
        :class="
          layoutState.themeId === 'dark'
            ? 'rd-panel-btn rd-panel-btn--primary'
            : 'rd-panel-btn'
        "
        @click="controller.setTheme('dark')"
      >
        setTheme('dark')
      </button>
      <button
        type="button"
        :class="
          layoutState.themeId !== 'dark'
            ? 'rd-panel-btn rd-panel-btn--primary'
            : 'rd-panel-btn'
        "
        @click="controller.setTheme('light')"
      >
        setTheme('light')
      </button>
    </div>
    <div class="rd-panel-row">
      <!--
        [EN] Switch UI locale between Korean ('ko') and English ('en') at runtime
        [KO] 런타임에 UI 언어를 한국어('ko')와 영어('en')로 즉시 전환
      -->
      <button
        type="button"
        :class="
          controller.getLocale() === 'ko'
            ? 'rd-panel-btn rd-panel-btn--primary'
            : 'rd-panel-btn'
        "
        @click="controller.setLocale('ko')"
      >
        setLocale('ko') · 한국어
      </button>
      <button
        type="button"
        :class="
          controller.getLocale() === 'en'
            ? 'rd-panel-btn rd-panel-btn--primary'
            : 'rd-panel-btn'
        "
        @click="controller.setLocale('en')"
      >
        setLocale('en') · English
      </button>
      <button
        type="button"
        class="rd-panel-btn"
        @click="controller.openCommandPalette()"
      >
        Open Command Palette (Ctrl+K)
      </button>
    </div>
  </div>
</template>
