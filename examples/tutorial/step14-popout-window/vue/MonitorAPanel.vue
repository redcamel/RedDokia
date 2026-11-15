<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

defineProps<RedDokiaViewRenderProps>();
const count = ref(1);
</script>

<template>
  <div class="rd-panel-root">
    <strong class="rd-panel-subheading">Monitor A · Stateful Counter</strong>
    <div class="rd-panel-mono-card">
      Live Counter: <strong>{{ count }}</strong>
    </div>
    <button type="button" class="rd-panel-btn" @click="count++">
      Increment (+1) — Preserved Across OS Window
    </button>
  </div>
</template>
