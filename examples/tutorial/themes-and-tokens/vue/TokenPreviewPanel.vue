<script setup lang="ts">
const TOKENS = [
  { name: '--rd-shell-bg', label: 'Shell Backdrop' },
  { name: '--rd-panel-bg', label: 'Side Panel Surface' },
  { name: '--rd-editor-bg', label: 'Contents Surface' },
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
        v-for="t in TOKENS"
        :key="t.name"
        style="padding: 10px; border-radius: 8px; border: 1px solid var(--rd-border); background: var(--rd-panel-bg)"
      >
        <div
          :style="{
            height: '28px',
            borderRadius: '5px',
            marginBottom: '8px',
            background: `var(${t.name})`,
            border: '1px solid var(--rd-border)',
          }"
        />
        <div style="font-size: 12px; font-weight: 600">{{ t.label }}</div>
        <code style="font-size: 11px; opacity: 0.8">{{ t.name }}</code>
      </div>
    </div>
  </div>
</template>
