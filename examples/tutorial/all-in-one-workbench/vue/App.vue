<script setup lang="ts">
import { ref } from 'vue';
import { RedDokia, RedDokiaIcons, type RedDokiaVueExpose } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const dockRef = ref<RedDokiaVueExpose | null>(null);
</script>

<template>
  <RedDokia
    ref="dockRef"
    :views="viewsSchema"
    :layout="layoutSchema"
    storage-key="reddokia-studio-demo-v1"
    :get-tab-context-menu-items="
      ({ viewId, viewSpec, controller }) => [
        {
          id: 'duplicate-tab',
          label: 'Duplicate Tab',
          icon: RedDokiaIcons.Layers,
          dividerBefore: true,
          action: () => {
            const copyId = `${viewId}-copy-${Date.now() % 1000}`;
            controller.openView(copyId, {
              templateId: 'editor-app',
              title: `${viewSpec?.title || viewId} (Copy)`,
              params: viewSpec?.params,
            });
          },
        },
      ]
    "
    :on-before-close-view="
      (_viewId, spec) =>
        !spec?.dirty || window.confirm(`Discard unsaved changes in ${spec.title}?`)
    "
    :on-external-native-drop="
      ({ files, dataTransfer }) => {
        const n = Date.now() % 10000;
        if (files.length > 0) {
          return files.map((file, idx) => ({
            viewId: `drop-file-${n}-${idx}`,
            templateId: 'editor-app',
            title: file.name,
            params: { filename: file.name, code: `// Dropped OS file: ${file.name}\n` },
          }));
        }
        const text = dataTransfer?.getData('text/plain') || `Asset_${n}.txt`;
        return {
          viewId: `drop-asset-${n}`,
          templateId: 'editor-app',
          title: text,
          params: { filename: text, code: `// Dropped payload: ${text}\n` },
        };
      }
    "
  />
</template>
