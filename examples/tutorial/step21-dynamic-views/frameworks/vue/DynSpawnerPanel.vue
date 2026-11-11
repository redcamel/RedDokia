<script setup lang="ts">
import { ref } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `controller` and `layoutState` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 `controller`와 `layoutState`를 주입받습니다
const props = defineProps<RedDokiaViewRenderProps>();

const seq = ref(1);

const leftBtnPrimary = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
  textAlign: 'left',
  fontVariantNumeric: 'tabular-nums',
} as const;

const leftBtnSecondary = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  textAlign: 'left',
  fontVariantNumeric: 'tabular-nums',
} as const;

function spawnTemplateInstance() {
  const n = seq.value;
  seq.value = n + 1;
  props.controller.openView(`dyn-inst-${n}`, {
    templateId: 'dyn-template',
    title: `Inspector #${n}`,
    badge: `P${n}`,
    renamable: true,
    targetGroupId: 'dyn-stage',
    params: { instanceId: n, mode: 'templateId', lod: n % 4 },
  });
}

function registerDynamicSchema() {
  const n = seq.value;
  seq.value = n + 1;
  props.controller.registerView(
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

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-title rd-panel-title--teal">Step 21 · Dynamic Views</div>
    <div class="rd-panel-body">
      Spawn parameterized tabs from <code class="rd-panel-inline-code">templateId</code> or register runtime view schemas.
    </div>
    <button type="button" :style="leftBtnPrimary" @click="spawnTemplateInstance">
      + openView(dyn-inst-{{ seq }}, templateId)
    </button>
    <button type="button" :style="leftBtnSecondary" @click="registerDynamicSchema">
      + registerView(dyn-reg-{{ seq }})
    </button>
    <div class="rd-panel-mono-card">
      runtimeViews: <strong>{{ Object.keys(layoutState.runtimeViews ?? {}).length }}</strong>
    </div>
  </div>
</template>
