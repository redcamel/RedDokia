<!--
  [EN] Switches `dark`/`light` via `controller.setTheme()` and overrides design tokens via `themeTokens`.
  [KO] `controller.setTheme()`로 다크/라이트 테마를 전환하고 `themeTokens`로 브랜드 디자인 토큰을 덮어씁니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Built-in Theme &amp; Brand Tokens</h3>
    <p style="font-size: 13px; opacity: 0.85">
      Active theme: <code>{{ layoutState.themeId }}</code>
    </p>
    <div style="display: flex; gap: 8px; margin-bottom: 14px">
      <button type="button" @click="controller.setTheme('dark')">
        Dark Theme
      </button>
      <button type="button" @click="controller.setTheme('light')">
        Light Theme
      </button>
    </div>
    <p style="font-size: 12.5px; opacity: 0.8">
      <code>themeTokens</code> overrides individual CSS variables such as
      <code>accent: '#6366f1'</code> and <code>islandRadius: '10px'</code> on
      top of the active theme.
    </p>
  </div>
</template>
