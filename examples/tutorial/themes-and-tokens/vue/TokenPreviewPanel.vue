<!--
  [EN] Switches `dark`/`light` via `controller.setTheme()` and overrides design tokens via `themeTokens`.
  [KO] `controller.setTheme()`로 다크/라이트 테마를 전환하고 `themeTokens`로 브랜드 디자인 토큰을 덮어씁니다.
-->
<script setup lang="ts">
const TOKENS = [
  { name: '--rd-shell-bg', label: 'Shell Backdrop' },
  { name: '--rd-panel-bg', label: 'Side Panel Surface' },
  { name: '--rd-contents-bg', label: 'Contents Surface' },
  { name: '--rd-group-header-bg', label: 'Tab Header Bar' },
  { name: '--rd-accent', label: 'Brand Accent' },
  { name: '--rd-border', label: 'Border Divider' },
];
</script>

<template>
  <div style="padding: 20px">
    <h3>Live CSS Design Tokens</h3>
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px">
      <div
        v-for="token in TOKENS"
        :key="token.name"
        style="padding: 10px; border-radius: 8px; border: 1px solid var(--rd-border); background: var(--rd-panel-bg)"
      >
        <div
          :style="{
            height: '28px',
            borderRadius: '5px',
            marginBottom: '8px',
            background: `var(${token.name})`,
            border: '1px solid var(--rd-border)',
          }"
        />
        <div style="font-size: 12px; font-weight: 600">{{ token.label }}</div>
        <code style="font-size: 11px; opacity: 0.8">{{ token.name }}</code>
      </div>
    </div>
  </div>
</template>
