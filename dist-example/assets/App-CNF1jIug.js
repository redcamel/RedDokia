var e=`<script lang="ts">
  /**
   * [EN] Demonstrates dragging external palette chips via \`startExternalDrag\` and dropping HTML5 / OS files via \`onExternalNativeDrop\` in Svelte 5.
   * [KO] Svelte 5에서 외부 팔레트 칩 드래그(\`startExternalDrag\`)와 HTML5 / OS 파일 드롭(\`onExternalNativeDrop\`)을 시연합니다.
   */
  import { RedDokia, type RedDokiaSvelteComponentInstance } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let dock: RedDokiaSvelteComponentInstance | undefined = $state();
  let nextWidgetIndex = $state(2);
<\/script>

<div style="width: 100%; height: 100%; display: flex; flex-direction: column">
  <header
    style="
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-bottom: 1px solid var(--rd-border);
      background: var(--rd-group-header-bg);
    "
  >
    <button
      type="button"
      style="cursor: grab"
      onpointerdown={(e) => {
        const widgetIndex = nextWidgetIndex;
        nextWidgetIndex = widgetIndex + 1;
        dock?.startExternalDrag(e, {
          viewId: \`widget-drag-\${widgetIndex}\`,
          templateId: 'dropped-widget',
          title: \`Dragged Widget #\${widgetIndex}\`,
          params: {
            source: 'startExternalDrag',
            kind: 'Chart',
            label: \`AnalyticsChart_\${widgetIndex}\`,
          },
        });
      }}
    >
      ⋮⋮ Drag Widget: Chart
    </button>
    <button
      type="button"
      style="cursor: grab"
      onpointerdown={(e) => {
        const widgetIndex = nextWidgetIndex;
        nextWidgetIndex = widgetIndex + 1;
        dock?.startExternalDrag(e, {
          viewId: \`telemetry-drag-\${widgetIndex}\`,
          templateId: 'dropped-widget',
          title: \`Telemetry #\${widgetIndex}\`,
          params: {
            source: 'startExternalDrag',
            kind: 'Telemetry',
            label: \`NodeMetrics_\${widgetIndex}\`,
          },
        });
      }}
    >
      ⋮⋮ Drag Widget: Telemetry
    </button>
    <div
      draggable="true"
      style="
        cursor: grab;
        padding: 4px 10px;
        border-radius: 6px;
        border: 1px dashed var(--rd-accent);
        font-size: 12px;
        user-select: none;
      "
      ondragstart={(e) => e.dataTransfer?.setData('text/plain', 'Asset_Scene.glb')}
    >
      📄 Drop File / Asset
    </div>
  </header>

  <div style="flex: 1; min-height: 0">
    <RedDokia
      bind:this={dock}
      views={viewsSchema}
      layout={layoutSchema}
      onExternalNativeDrop={({ files, dataTransfer }) => {
        const widgetIndex = nextWidgetIndex;
        nextWidgetIndex = widgetIndex + 1;
        if (files.length > 0) {
          return files.map((file, fileIdx) => ({
            viewId: \`native-file-\${widgetIndex}-\${fileIdx}\`,
            templateId: 'dropped-widget',
            title: file.name,
            params: {
              source: 'OS File Drop',
              kind: file.type || 'application/octet-stream',
              label: file.name,
              sizeKb: Math.max(1, Math.round(file.size / 1024)),
            },
          }));
        }
        const label =
          dataTransfer?.getData('text/plain') || \`NativeAsset_\${widgetIndex}\`;
        return {
          viewId: \`native-asset-\${widgetIndex}\`,
          templateId: 'dropped-widget',
          title: \`\${label} #\${widgetIndex}\`,
          params: {
            source: 'HTML5 Drag & Drop',
            kind: 'Asset',
            label,
          },
        };
      }}
    />
  </div>
</div>
`;export{e as default};