<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `geometry` and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 지오메트리(`geometry`)와 제어 API(`controller`)를 주입받습니다
  let { geometry, controller }: RedDokiaViewRenderProps = $props();

  let showHeader = $derived(
    geometry.groupRects['hl-kiosk-group']?.node?.showHeader !== false
  );
  let locked = $derived(
    Boolean(geometry.groupRects['hl-kiosk-group']?.node?.locked)
  );
</script>

<div class="rd-panel-root rd-panel-root--between">
  <div>
    <div>
      <span class="rd-panel-badge rd-panel-badge--teal">HEADERLESS &amp; LOCKED CHROME</span>
    </div>
    <h4 class="rd-panel-title rd-panel-title--spaced">Runtime Group Guard Controls</h4>
    <p class="rd-panel-body">
      Try dragging <code class="rd-panel-inline-code">DraggableTab.tsx</code> onto the right pane
      — while <code class="rd-panel-inline-code">locked: true</code>, drop zones are rejected.
    </p>
  </div>
  <div class="rd-panel-row">
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--mono"
      onclick={() => controller.setGroupOptions('hl-kiosk-group', { showHeader: !showHeader })}
    >
      showHeader: {String(showHeader)}
    </button>
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--mono"
      onclick={() => controller.setGroupOptions('hl-kiosk-group', { locked: !locked })}
    >
      locked: {String(locked)}
    </button>
  </div>
</div>
