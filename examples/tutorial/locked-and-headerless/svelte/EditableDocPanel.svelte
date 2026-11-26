<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller }: RedDokiaViewRenderProps = $props();
  let headerVisible = $state(false);

  function toggleHeader() {
    headerVisible = !headerVisible;
    controller.setGroupOptions('kiosk-preview', { showHeader: headerVisible });
  }
</script>

<div style="padding: 20px">
  <h3>Editable Group</h3>
  <p>
    Try dragging this tab over the right preview panel — drops are blocked while
    <code>locked: true</code> is active.
  </p>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button type="button" onclick={toggleHeader}>
      Toggle Right Header ({headerVisible ? 'SHOWN' : 'HIDDEN'})
    </button>
    <button
      type="button"
      onclick={() => controller.toggleGroupLock('kiosk-preview')}
    >
      Toggle Right Lock
    </button>
  </div>
</div>
