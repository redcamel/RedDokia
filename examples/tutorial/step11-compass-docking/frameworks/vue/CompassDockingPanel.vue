<script setup lang="ts">
import { computed } from 'vue';
import type { DockZone, RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live view context and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 뷰 컨텍스트와 제어 API(`controller`)를 주입받습니다
const props = defineProps<RedDokiaViewRenderProps>();

const ZONES: DockZone[] = ['left', 'top', 'center', 'bottom', 'right'];

const accent = computed(() => (props.viewSpec?.params?.accent as string) || 'var(--rd-accent)');
const badgeText = computed(() => (props.viewSpec?.params?.badgeText as string) || 'PANEL');

// [EN] Locate another group in the grid tree to use as the programmatic compass dock target
// [KO] 프로그래밍 방식의 나침반 도킹 대상으로 사용할 다른 탭 그룹 ID를 그리드 트리에서 탐색
const siblingGroupId = computed(() => {
  const stack = [...props.layoutState.rootGrid.children];
  while (stack.length > 0) {
    const node = stack.shift()!;
    if (node.type === 'group' && node.id !== props.groupId) return node.id;
    if (node.type === 'split') stack.push(...node.children);
  }
  return null;
});
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span
        class="rd-panel-pill"
        :style="{ border: `1px solid ${accent}`, color: accent }"
      >
        {{ badgeText }}
      </span>
      <span class="rd-panel-mono-meta">
        {{ groupId ?? 'floating' }} · {{ Math.round(width) }}×{{ Math.round(height) }}px
      </span>
    </div>

    <div class="rd-panel-col">
      <div class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</div>
      <div class="rd-panel-body">
        Drag any tab over a panel to reveal the 5-Zone Compass Overlay, or drag near outer borders for Root-Edge splits.
      </div>
    </div>

    <div
      style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 10px"
    >
      <div class="rd-panel-mono-meta">
        PROGRAMMATIC COMPASS DOCK ({{ siblingGroupId ?? 'same group' }})
      </div>
      <div class="rd-panel-row">
        <button
          v-for="zone in ZONES"
          :key="zone"
          type="button"
          :disabled="!siblingGroupId"
          class="rd-panel-btn rd-panel-btn--mono"
          :style="siblingGroupId ? undefined : { opacity: 0.5, cursor: 'not-allowed' }"
          @click="siblingGroupId && controller.dockViewToGroup(viewId, siblingGroupId, zone)"
        >
          {{ zone.toUpperCase() }}
        </button>
        <button
          type="button"
          class="rd-panel-btn rd-panel-btn--mono"
          @click="controller.dockViewToRootEdge(viewId, 'bottom')"
        >
          ROOT BOTTOM
        </button>
        <button
          type="button"
          class="rd-panel-btn rd-panel-btn--mono"
          style="color: var(--rd-accent-teal)"
          @click="controller.resetLayout()"
        >
          Reset
        </button>
      </div>
    </div>
  </div>
</template>
