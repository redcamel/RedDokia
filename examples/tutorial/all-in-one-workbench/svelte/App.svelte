<script lang="ts">
  import { RedDokia, RedDokiaIcons, type RedDokiaSvelteComponentInstance } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let dock: RedDokiaSvelteComponentInstance | undefined = $state();
</script>

<RedDokia
  bind:this={dock}
  views={viewsSchema}
  layout={layoutSchema}
  storageKey="reddokia-studio-demo-v1"
  getTabContextMenuItems={({ viewId, viewSpec, controller }) => [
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
  ]}
  onBeforeCloseView={(_viewId, spec) =>
    !spec?.dirty || window.confirm(`Discard unsaved changes in ${spec.title}?`)
  }
  onExternalNativeDrop={({ files, dataTransfer }) => {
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
  }}
/>
