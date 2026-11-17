<script setup lang="ts">
import { computed } from 'vue';
import { RedDokiaIcons, type RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();

const PRESETS = [
  {
    label: 'Healthy (9ms)',
    status: 'healthy',
    latency: '9ms',
    icon: RedDokiaIcons.CheckCircle2,
  },
  {
    label: 'Warning (96ms)',
    status: 'warning',
    latency: '96ms',
    icon: RedDokiaIcons.AlertCircle,
  },
  {
    label: 'Critical (340ms)',
    status: 'critical',
    latency: '340ms',
    icon: RedDokiaIcons.Flame,
  },
];

const status = computed(() => (props.viewSpec?.params?.status as string) || 'healthy');
const latency = computed(() => (props.viewSpec?.params?.latency as string) || '10ms');
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSpec?.title ?? viewId }} ({{ status.toUpperCase() }} · {{ latency }})</h3>
    <ul>
      <li>
        <code>#group-header-actions</code> — Adds the <code>+ New Tab</code> button to each group header
      </li>
      <li>
        <code>getTabContextMenuItems</code> — Right-click a tab to select <strong>Toggle [VERIFIED] Tag</strong>
      </li>
      <li>
        <code>onDuplicateView</code> — Splits a single-tab group by cloning the active service tab
      </li>
    </ul>

    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button
        v-for="item in PRESETS"
        :key="item.status"
        type="button"
        @click="
          controller.updateView(viewId, {
            icon: item.icon,
            params: { status: item.status, latency: item.latency },
          })
        "
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>
