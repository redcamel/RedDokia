<script setup lang="ts">
/**
 * [EN] Mounts the Custom Tab (`#tab`), Group Header Actions (`#group-header-actions`), and Tab Context Menu (`getTabContextMenuItems`) workspace in Vue 3.
 * [KO] Vue 3 환경에서 `#tab` 슬롯, `#group-header-actions` 슬롯, 탭 우클릭 메뉴(`getTabContextMenuItems`)가 결합된 워크스페이스를 렌더링합니다.
 */
import { RedDokiaIcons, type RedDokiaTabContextMenuProps } from 'reddokia';
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

let seq = 1;

function getDotColor(status?: unknown): string {
  if (status === 'critical') return 'var(--rd-color-danger, #fb7185)';
  if (status === 'warning') return 'var(--rd-color-warning, #fbbf24)';
  return 'var(--rd-color-success, #34d399)';
}

function getTabContextMenuItems({
  viewId,
  viewSpec,
  controller,
}: RedDokiaTabContextMenuProps) {
  return [
    {
      id: 'toggle-verified-tag',
      label: 'Toggle [VERIFIED] Tag',
      icon: RedDokiaIcons.CheckCircle2,
      dividerBefore: true,
      action: () => {
        const current = viewSpec?.title || viewId;
        const nextTitle = current.startsWith('[VERIFIED] ')
          ? current.replace('[VERIFIED] ', '')
          : `[VERIFIED] ${current}`;
        controller.renameView(viewId, nextTitle);
      },
    },
  ];
}
</script>

<template>
  <RedDokia
    :views="viewsSchema"
    :layout="layoutSchema"
    :showGroupHeaderActions="true"
    :showTopBar="false"
    :showStatusBar="false"
    :showEdgeBars="false"
    :getTabContextMenuItems="getTabContextMenuItems"
    :onDuplicateView="
      (sourceViewId: string) => ({
        id: `${sourceViewId}-dup-${++seq}`,
        templateId: 'api-gateway',
        title: `Replica #${seq}`,
        icon: RedDokiaIcons.Activity,
        params: { status: 'healthy', latency: '6ms' },
      })
    "
  >
    <template #tab="{ viewId, viewSpec, close }">
      <span
        :style="{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          flexShrink: 0,
          background: getDotColor(viewSpec?.params?.status),
        }"
      />
      <span class="rd-tab-title rd-tab__title">
        {{ viewSpec?.title ?? viewId }}
      </span>
      <span
        v-if="viewSpec?.params?.latency"
        style="
          padding: 1px 6px;
          border-radius: 5px;
          border: 1px solid var(--rd-border);
          background: var(--rd-panel-bg);
          color: var(--rd-text-muted);
          font-family: var(--rd-font-mono);
          font-size: 12px;
          font-weight: 600;
          line-height: 1.3;
        "
      >
        {{ viewSpec.params.latency }}
      </span>
      <button
        type="button"
        class="rd-tab-close rd-tab__btn rd-tab__btn--close"
        @click.stop="close()"
      >
        ×
      </button>
    </template>

    <template #group-header-actions="{ group, controller }">
      <button
        type="button"
        style="
          height: 26px;
          padding: 0 10px;
          display: inline-flex;
          align-items: center;
          border-radius: 6px;
          border: 1px solid var(--rd-border);
          background: var(--rd-panel-bg);
          color: var(--rd-accent-teal);
          font-family: var(--rd-font-mono);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        "
        @click.stop="
          seq += 1;
          controller.openView(`service-node-${seq}`, {
            templateId: 'api-gateway',
            targetGroupId: group.id,
            title: `Worker #${seq}`,
            icon: RedDokiaIcons.Activity,
            params: { status: 'healthy', latency: '8ms' },
          });
        "
      >
        + New Tab
      </button>
    </template>
  </RedDokia>
</template>
