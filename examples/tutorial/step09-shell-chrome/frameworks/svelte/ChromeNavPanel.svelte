<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `width`, `height`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 크기(`width`, `height`)와 제어 API(`controller`)를 주입받습니다
  let { width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root rd-panel-root--between">
  <div>
    <div>
      <span class="rd-panel-badge rd-panel-badge--teal">
        SIDEBAR · {Math.round(width)} × {Math.round(height)}px
      </span>
    </div>
    <p class="rd-panel-body" style="margin-top: 10px">
      Connected to TopBar View menu, EdgeBar stripe, and StatusBar counters.
    </p>
  </div>
  <div>
    <button type="button" class="rd-panel-btn" onclick={() => controller.toggleLeftColumn()}>
      Hide Sidebar
    </button>
  </div>
</div>
