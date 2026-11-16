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
            ? 'Transient italic preview slot (reused on 1-click in Explorer)'
            : 'Permanent tab (kept open when browsing other files)'
        }}
      </li>
      <li>
        <code>renamable: true</code> — Press <code>F2</code> or double-click the tab header to rename inline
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
        @click="controller.renameView(viewId, 'RenamedFile.ts')"
      >
        Rename to &ldquo;RenamedFile.ts&rdquo;
      </button>
    </div>
  </div>
</template>
