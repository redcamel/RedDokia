<script setup lang="ts">
import { computed } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `viewId`, `viewSpec`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 뷰 스펙(`viewSpec`)과 제어 API(`controller`)를 주입받습니다
const props = defineProps<RedDokiaViewRenderProps>();

const isPinned = computed(() => Boolean(props.viewSpec?.pinned));
const isClosable = computed(() => props.viewSpec?.closable !== false);
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</span>
      <div class="rd-panel-row">
        <span
          class="rd-panel-pill"
          :style="{ color: isPinned ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)' }"
        >
          pinned: {{ String(isPinned) }}
        </span>
        <span class="rd-panel-pill" style="color: var(--rd-text-muted)">
          closable: {{ String(isClosable) }}
        </span>
      </div>
    </div>

    <div class="rd-panel-body">
      Pinned tabs anchor to the left side of the tab bar and resist bulk-close operations. Hover the tab strip and roll your mouse wheel to scroll horizontally across overflowing tabs.
    </div>

    <div class="rd-panel-row">
      <!--
        [EN] Toggle pin status of the current tab ('pinned: true' <-> 'pinned: false')
        [KO] 현재 탭의 고정 상태('pinned: true' <-> 'pinned: false') 토글
      -->
      <button
        type="button"
        :class="isPinned ? 'rd-panel-btn' : 'rd-panel-btn rd-panel-btn--primary'"
        :style="isPinned ? { borderColor: 'var(--rd-accent)' } : undefined"
        @click="controller.togglePinView(viewId)"
      >
        {{ isPinned ? 'Unpin Current Tab' : 'Pin Current Tab' }}
      </button>
      <button type="button" class="rd-panel-btn" @click="controller.resetLayout()">
        Reset All 8 Tabs
      </button>
    </div>
  </div>
</template>
