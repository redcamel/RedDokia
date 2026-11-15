<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const props = defineProps<RedDokiaViewRenderProps>();

const PRESETS = [
  { label: 'Healthy (9ms)', status: 'healthy', latency: '9ms' },
  { label: 'Warning (96ms)', status: 'warning', latency: '96ms' },
  { label: 'Critical (340ms)', status: 'critical', latency: '340ms' },
];

const status = computed(() => (props.viewSpec?.params?.status as string) || 'healthy');
const latency = computed(() => (props.viewSpec?.params?.latency as string) || '10ms');
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</span>
      <span class="rd-panel-badge rd-panel-pill rd-panel-badge--teal">
        {{ status.toUpperCase() }} · {{ latency }}
      </span>
    </div>

    <ul class="rd-panel-list">
      <li>
        <code class="rd-panel-inline-code">#tab</code> — Wraps the default tab
        with a live status dot and latency badge
      </li>
      <li>
        <code class="rd-panel-inline-code">#group-header-actions</code> &amp;
        <code class="rd-panel-inline-code">onDuplicateView</code> — Adds
        <strong>+ New Tab</strong> and single-tab split cloning to group headers
      </li>
      <li>
        <code class="rd-panel-inline-code">getTabContextMenuItems</code> —
        Right-click any tab to run
        <strong>&ldquo;Toggle [VERIFIED] Tag&rdquo;</strong>
      </li>
    </ul>

    <div class="rd-panel-row">
      <button
        v-for="item in PRESETS"
        :key="item.status"
        type="button"
        class="rd-panel-btn rd-panel-btn--mono"
        :class="status === item.status ? 'rd-panel-btn--primary' : ''"
        @click="
          controller.updateView(viewId, {
            params: { status: item.status, latency: item.latency },
          })
        "
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>
