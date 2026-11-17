<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const props = defineProps<RedDokiaViewRenderProps>();
const isPreview = computed(() => Boolean(props.viewSpec?.preview));
</script>

<template>
  <div style="padding: 20px">
    <h3>{{ viewSpec?.title ?? viewId }}</h3>
    <ul>
      <li>
        <code>preview: {{ String(isPreview) }}</code> —
        {{
          isPreview
            ? 'Transient italic preview slot (reused on 1-click in Explorer; double-click tab to keep open)'
            : 'Permanent tab (kept open when browsing other files)'
        }}
      </li>
      <li>
        <code>updateView(id, &#123; title &#125;)</code> — Updates the tab title programmatically at runtime
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button
        v-if="isPreview"
        type="button"
        @click="controller.promotePreviewView(viewId)"
      >
        Promote Preview Tab (promotePreviewView)
      </button>
      <button
        type="button"
        @click="controller.updateView(viewId, { title: 'RenamedFile.ts' })"
      >
        Rename to &ldquo;RenamedFile.ts&rdquo;
      </button>
    </div>
  </div>
</template>
