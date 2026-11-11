<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  let { viewId, groupId, width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

{#if viewId === 'qs-welcome'}
  <div class="rd-panel-root rd-panel-root--between">
    <div class="rd-panel-col">
      <div>
        <span class="rd-panel-badge rd-panel-badge--accent">STEP 01 · QUICKSTART</span>
      </div>
      <h3 class="rd-panel-title">Declarative 2-Pane Workbench</h3>
      <p class="rd-panel-body">
        Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.
      </p>
    </div>
    <div class="rd-panel-row-between">
      <code class="rd-panel-code-readout">{Math.round(width)} × {Math.round(height)}px</code>
      <button type="button" class="rd-panel-btn" onclick={() => controller.equalizeSplit('qs-root')}>
        Equalize 50:50
      </button>
    </div>
  </div>
{:else}
  <div class="rd-panel-root rd-panel-root--between">
    <div class="rd-panel-col">
      <div>
        <span class="rd-panel-badge rd-panel-badge--accent">LIVE GEOMETRY</span>
      </div>
      <div class="rd-panel-card">
        <div class="rd-panel-viewport-label">Viewport Bounds</div>
        <div class="rd-panel-hero">{Math.round(width)} × {Math.round(height)}px</div>
        <div class="rd-panel-mono-meta rd-panel-mono-meta--offset">
          view: {viewId} · group: {groupId ?? 'floating'}
        </div>
      </div>
    </div>
    <div>
      <button type="button" class="rd-panel-btn" onclick={() => controller.resetLayout()}>
        Reset Layout
      </button>
    </div>
  </div>
{/if}
