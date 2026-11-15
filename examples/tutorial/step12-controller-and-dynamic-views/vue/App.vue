<script setup lang="ts">
/**
 * [EN] Combines an external `<header>` toolbar (`ref`) with runtime parameterized tab spawning (`openView` + `templateId`) in Vue 3.
 * [KO] Vue 3에서 외부 `<header>` 툴바(`ref`) 제어와 런타임 동적 파라미터 탭 생성(`openView` + `templateId`)을 함께 시연합니다.
 */
import { ref } from 'vue';
import { RedDokia, type RedDokiaVueExpose } from 'reddokia/vue';
import { step12LayoutSchema } from '../layoutSchema';
import { step12ViewsSchema } from './viewsSchema';

const dockRef = ref<RedDokiaVueExpose | null>(null);
const extSeq = ref(2);

function spawnFromToolbar() {
  const n = extSeq.value++;
  dockRef.value?.openView(`entity-ext-${n}`, {
    templateId: 'entity-template',
    targetGroupId: 'center',
    title: `Entity #${n} (Toolbar)`,
    params: { entityName: `TurretUnit_${n}`, hp: 100 + n * 50 },
  });
}
</script>

<template>
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column">
    <header
      style="
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        border-bottom: 1px solid var(--rd-border);
        background: var(--rd-group-header-bg);
      "
    >
      <button type="button" class="rd-panel-btn" @click="dockRef?.focusAdjacentGroup('left')">
        ← Focus Left
      </button>
      <button type="button" class="rd-panel-btn" @click="dockRef?.focusAdjacentGroup('right')">
        Focus Right →
      </button>
      <button type="button" class="rd-panel-btn" @click="dockRef?.splitActiveGroup('horizontal')">
        Split Right
      </button>
      <button type="button" class="rd-panel-btn" @click="dockRef?.moveActiveViewToAdjacentGroup('right')">
        Move Tab ⇥
      </button>
      <button type="button" class="rd-panel-btn" @click="dockRef?.toggleMaximizeGroup()">
        Zen Maximize
      </button>
      <button type="button" class="rd-panel-btn rd-panel-btn--primary" @click="spawnFromToolbar">
        + Spawn Tab from Toolbar
      </button>
      <button type="button" class="rd-panel-btn" @click="dockRef?.resetLayout()">
        Reset
      </button>
    </header>

    <div style="flex: 1; min-height: 0">
      <RedDokia
        ref="dockRef"
        :views="step12ViewsSchema"
        :layout="step12LayoutSchema"
      />
    </div>
  </div>
</template>
