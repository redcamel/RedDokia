<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `viewSpec` and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 뷰 스펙(`viewSpec`)과 제어 API(`controller`)를 주입받습니다
  let { viewSpec, controller }: RedDokiaViewRenderProps = $props();

  const count = $derived(
    typeof viewSpec?.badge === 'number'
      ? viewSpec.badge
      : Number(viewSpec?.badge || 0)
  );
</script>

<div class="rd-panel-root">
  <div class="rd-panel-title">Live Tab Badge Count: {count}</div>
  <div class="rd-panel-body">
    Update tab notification badges dynamically via controller.updateView('dirty-problems', &#123; badge &#125;).
  </div>
  <div class="rd-panel-row">
    <!--
      [EN] Increment or clear the tab badge counter dynamically
      [KO] 탭 배지 카운터를 동적으로 증가시키거나 초기화
    -->
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.updateView('dirty-problems', { badge: count + 1 })}
    >
      +1 Diagnostic
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.updateView('dirty-problems', { badge: count + 5 })}
    >
      +5 Warnings
    </button>
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.updateView('dirty-problems', { badge: '' })}
    >
      Clear Badge
    </button>
  </div>
</div>
