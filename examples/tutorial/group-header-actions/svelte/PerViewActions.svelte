<!--
  [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel).
  [KO] 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
-->
<script lang="ts">
  import { RedDokiaIcons, type RedDokiaGroupActionsRenderProps } from 'reddokia/svelte';

  let { activeViewId, viewSchema, controller }: RedDokiaGroupActionsRenderProps =
    $props();

  function handleToggleDirty() {
    if (!activeViewId) return;
    controller.setViewDirty(activeViewId, !viewSchema?.dirty);
  }

  function handleToggleHighlight() {
    if (!activeViewId) return;
    const isHighlighted = viewSchema?.icon === RedDokiaIcons.Sparkles;
    controller.updateView(activeViewId, {
      icon: isHighlighted ? RedDokiaIcons.Sliders : RedDokiaIcons.Sparkles,
    });
  }
</script>

<button
  type="button"
  class="rd-group-action-btn"
  title={viewSchema?.dirty ? 'Mark tab saved' : 'Mark tab dirty'}
  data-testid="per-view-dirty-btn"
  onclick={handleToggleDirty}
>
  ●
</button>
<button
  type="button"
  class="rd-group-action-btn"
  title={viewSchema?.icon === RedDokiaIcons.Sparkles
    ? 'Restore default icon'
    : 'Highlight tab icon'}
  data-testid="per-view-highlight-btn"
  onclick={handleToggleHighlight}
>
  ★
</button>
