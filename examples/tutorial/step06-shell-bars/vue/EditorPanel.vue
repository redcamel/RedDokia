<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const nextTheme = computed(() =>
  props.layoutState.themeId === 'dark' ? 'light' : 'dark'
);
const nextLocale = computed(() =>
  props.controller.getLocale() === 'ko' ? 'en' : 'ko'
);
</script>

<template>
  <!--
    [EN] Main editor panel ('editor') demonstrating runtime theme & locale switching alongside custom TopBar and StatusBar slots.
    [KO] 커스텀 TopBar/StatusBar 슬롯과 함께 런타임 테마(`setTheme`) 및 다국어(`setLocale`) 전환을 시연하는 메인 에디터 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>ShellApp.tsx ({{ Math.round(width) }} × {{ Math.round(height) }}px)</h3>
    <ul>
      <li>
        <code>showTopBar</code> &amp; <code>showStatusBar</code> enable built-in
        workbench bars
      </li>
      <li>
        <code>#top-bar-right</code> &amp; <code>#status-bar-right</code> inject
        custom host actions and status items
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="controller.setTheme(nextTheme)">
        Switch to {{ nextTheme }} theme
      </button>
      <button type="button" @click="controller.setLocale(nextLocale)">
        Locale: {{ controller.getLocale().toUpperCase() }} →
        {{ nextLocale.toUpperCase() }}
      </button>
    </div>
  </div>
</template>
