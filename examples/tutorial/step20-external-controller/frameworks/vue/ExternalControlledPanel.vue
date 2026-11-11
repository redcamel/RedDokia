<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Receives `viewId`, `viewSpec`, `groupId`, `width`, `height`, and `layoutState` via `<Teleport>` portal
// [KO] `<Teleport>` 포털을 통해 `viewId`, `viewSpec`, `groupId`, `width`, `height`, `layoutState`를 주입받습니다
defineProps<RedDokiaViewRenderProps>();

const pillActiveGroupStyle = {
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
  border: '1px solid var(--rd-accent)',
  color: 'var(--rd-accent)',
} as const;

const pillIdleGroupStyle = {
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
  color: 'var(--rd-text-muted)',
} as const;

const readoutCardStyle = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-text-muted)',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
} as const;
</script>

<template>
  <div class="rd-panel-root">
    <div class="rd-panel-row-between">
      <span class="rd-panel-title">{{ viewSpec?.title ?? viewId }}</span>
      <!--
        [EN] Highlights whether this panel's group currently holds focus
        [KO] 현재 패널이 속한 그룹의 활성 포커스 여부 표시
      -->
      <span
        :style="groupId !== null && layoutState.activeGroupId === groupId ? pillActiveGroupStyle : pillIdleGroupStyle"
      >
        {{ groupId !== null && layoutState.activeGroupId === groupId ? 'ACTIVE GROUP' : 'IDLE GROUP' }}
      </span>
    </div>

    <div :style="readoutCardStyle">
      <div>
        groupId: <span style="color: var(--rd-text-main)">{{ groupId ?? 'floating' }}</span>
      </div>
      <div>
        viewport: <span style="color: var(--rd-text-main)">{{ Math.round(width) }} × {{ Math.round(height) }} px</span>
      </div>
      <div>
        zenMode: <span style="color: var(--rd-accent-teal); font-weight: 600">{{ groupId !== null && layoutState.maximizedGroupId === groupId ? 'MAXIMIZED' : 'SPLIT GRID' }}</span>
      </div>
    </div>

    <div class="rd-panel-body">
      Use the external Host Application Toolbar above the workbench to navigate focus across adjacent groups, move the active tab right, or toggle Zen Mode imperatively.
    </div>
  </div>
</template>
