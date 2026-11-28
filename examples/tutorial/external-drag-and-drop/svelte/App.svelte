<script lang="ts">
  /**
   * [EN] Demonstrates dragging external palette widgets into any docking zone via `startExternalDrag()` in Svelte 5.
   * [KO] Svelte 5에서 외부 팔레트 위젯을 `startExternalDrag()`로 원하는 도킹 존에 바로 배치합니다.
   */
  import { RedDokia, type RedDokiaSvelteComponentInstance } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let dock: RedDokiaSvelteComponentInstance | undefined = $state();
  let nextWidgetIndex = $state(2);
</script>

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
        // [EN] Start a RedDokia pointer drag with live docking ghost & zone guides
        // [KO] 도킹 고스트와 드롭 영역 가이드를 띄우는 RedDokia 외부 포인터 드래그 시작
        dock?.startExternalDrag(e, {
          viewId: `widget-drag-${widgetIndex}`,
          templateId: 'dropped-widget',
          title: `Chart Widget #${widgetIndex}`,
          params: {
            source: 'startExternalDrag',
            kind: 'Chart',
            label: `AnalyticsChart_${widgetIndex}`,
          },
        });
      }}
    >
      ⋮⋮ Chart Widget (startExternalDrag)
    </button>
  </header>

  <div style="flex: 1; min-height: 0">
    <RedDokia bind:this={dock} views={viewsSchema} layout={layoutSchema} />
  </div>
</div>
