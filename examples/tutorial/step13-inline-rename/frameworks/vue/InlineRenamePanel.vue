<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives live `viewId`, `viewSpec`, and `controller` props via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 실시간 뷰 스펙(`viewSpec`)과 제어 API(`controller`)를 주입받습니다
const props = defineProps<RedDokiaViewRenderProps>();

const isRenamable = computed(() => props.viewSpec?.renamable !== false);
const draft = ref(props.viewSpec?.title ?? props.viewId);

// [EN] Keep input field synchronized when the user renames the tab via F2 or double-click
// [KO] 사용자가 탭 헤더에서 F2 또는 더블 클릭으로 이름을 변경하면 입력 필드 값도 동기화
watch(
  () => props.viewSpec?.title,
  newTitle => {
    if (newTitle) draft.value = newTitle;
  }
);
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</span>
      <span
        :style="{
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '26px',
          boxSizing: 'border-box',
          padding: '4px 10px',
          borderRadius: '999px',
          fontSize: '12px',
          fontWeight: 600,
          fontFamily: 'var(--rd-font-mono)',
          background: 'var(--rd-group-header-bg)',
          border: '1px solid var(--rd-border)',
          color: isRenamable ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)',
        }"
      >
        {{ isRenamable ? 'renamable: true' : 'renamable: false (Locked)' }}
      </span>
    </div>

    <div class="rd-panel-body">
      {{
        isRenamable
          ? 'Double-click this tab header, press F2 while the tab is focused, or right-click the tab to rename inline.'
          : 'This configuration tab sets renamable: false, preventing accidental inline title edits.'
      }}
    </div>

    <div
      v-if="isRenamable"
      style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; align-items: center; gap: 8px; flex-wrap: wrap"
    >
      <input
        v-model="draft"
        type="text"
        style="min-height: 36px; box-sizing: border-box; padding: 8px 14px; border-radius: 8px; border: 1px solid var(--rd-border); color: var(--rd-text-main); font-family: var(--rd-font-mono); font-size: 13.5px; outline: none; background: var(--rd-editor-bg)"
      />
      <!--
        [EN] Programmatically rename the view and fire `onRenameView`
        [KO] 프로그래밍 방식으로 뷰 제목을 변경하고 `onRenameView` 콜백 트리거
      -->
      <button
        type="button"
        style="min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--rd-accent); border: 1px solid var(--rd-accent); color: var(--rd-text-on-accent, #ffffff); font-family: var(--rd-font-mono)"
        @click="draft.trim() && controller.renameView(viewId, draft.trim())"
      >
        controller.renameView()
      </button>
    </div>
  </div>
</template>
