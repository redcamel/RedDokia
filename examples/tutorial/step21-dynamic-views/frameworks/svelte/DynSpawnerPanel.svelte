<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `controller` and `layoutState` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 `controller`와 `layoutState`를 주입받습니다
  let { controller, layoutState }: RedDokiaViewRenderProps = $props();

  let seq = $state(1);
  let runtimeCount = $derived(Object.keys(layoutState.runtimeViews ?? {}).length);

  function spawnTemplateInstance() {
    const n = seq;
    seq = n + 1;
    controller.openView(`dyn-inst-${n}`, {
      templateId: 'dyn-template',
      title: `Inspector #${n}`,
      badge: `P${n}`,
      renamable: true,
      targetGroupId: 'dyn-stage',
      params: { instanceId: n, mode: 'templateId', lod: n % 4 },
    });
  }

  function registerDynamicSchema() {
    const n = seq;
    seq = n + 1;
    controller.registerView(
      {
        id: `dyn-reg-${n}`,
        templateId: 'dyn-template',
        title: `Registered #${n}`,
        badge: 'REG',
        renamable: true,
        params: { instanceId: n, mode: 'registerView', sampleRate: 60 * n },
      },
      { open: true, targetGroupId: 'dyn-stage' }
    );
  }
</script>

<div class="rd-panel-root">
  <div class="rd-panel-title rd-panel-title--teal">Step 21 · Dynamic Views</div>
  <div class="rd-panel-body">
    Spawn parameterized tabs from <code class="rd-panel-inline-code">templateId</code> or register runtime view schemas.
  </div>
  <button
    type="button"
    style="min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--rd-accent); color: var(--rd-text-on-accent, #ffffff); border: 1px solid var(--rd-accent); text-align: left; font-variant-numeric: tabular-nums;"
    onclick={spawnTemplateInstance}
  >
    + openView(dyn-inst-{seq}, templateId)
  </button>
  <button
    type="button"
    style="min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--rd-group-header-bg); color: var(--rd-text-main); border: 1px solid var(--rd-border); text-align: left; font-variant-numeric: tabular-nums;"
    onclick={registerDynamicSchema}
  >
    + registerView(dyn-reg-{seq})
  </button>
  <div class="rd-panel-mono-card">
    runtimeViews: <strong>{runtimeCount}</strong>
  </div>
</div>
