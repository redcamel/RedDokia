<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  let { controller }: RedDokiaViewRenderProps = $props();

  const FILES = [
    { id: 'file-a', name: 'CameraRig.ts' },
    { id: 'file-b', name: 'PostProcess.wgsl' },
    { id: 'file-c', name: 'PhysicsWorld.ts' },
  ];
</script>

<div class="rd-panel-root rd-panel-root--alt">
  <div class="rd-panel-mono-meta">
    1-CLICK = PREVIEW · 2-CLICK = KEEP OPEN
  </div>
  <div class="rd-panel-col">
    {#each FILES as file}
      <button
        type="button"
        style="padding: 8px 14px; border-radius: 8px; font-size: 13px; cursor: pointer; background: var(--rd-group-header-bg); color: var(--rd-text-main); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); min-height: 36px; text-align: left; font-weight: 500"
        onclick={() =>
          controller.openView(file.id, {
            targetGroupId: 'center',
            preview: true,
          })}
        ondblclick={() => {
          controller.openView(file.id, {
            targetGroupId: 'center',
            preview: false,
          });
          controller.promotePreviewView(file.id);
        }}
      >
        {file.name}
      </button>
    {/each}
  </div>
</div>
