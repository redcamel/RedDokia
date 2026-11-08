import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { STUDIO_VIEWS } from './views';
import { STUDIO_LAYOUT } from './layout';

export function GameStudioExample() {
  return (
    <RedDokiaWorkbench
      title="RedDokia 3D Game & Shader Studio"
      logoText="3D"
      storageKey="reddokia-example-gamestudio-v1"
      responsiveCollapse
      views={STUDIO_VIEWS}
      defaultLayout={STUDIO_LAYOUT}
      renderGroupHeaderActions={({ group, controller }) =>
        group.role === 'document' ? (
          <button
            type="button"
            onClick={() => {
              const suffix = Date.now().toString(36).slice(-3).toUpperCase();
              controller.openView(`shader-${suffix}`, {
                templateId: 'shader-wgsl',
                title: `Pass_${suffix}.wgsl`,
                badge: 'WGSL',
                targetGroupId: group.id,
                params: { entryPoint: `Pass_${suffix}` }
              });
            }}
            title="현재 에디터 그룹에 새 WGSL 셰이더 탭 동적 생성"
            className="h-6 px-2 rounded-[5px] bg-[var(--rd-accent)]/18 hover:bg-[var(--rd-accent)] text-[11px] font-mono font-medium text-[var(--rd-accent)] hover:text-white transition-colors"
          >
            + WGSL
          </button>
        ) : null
      }
      getTabContextMenuItems={({ viewId, viewSpec, groupId, controller }) => [
        {
          id: 'ctx-duplicate-tab',
          label: '이 탭 복제하기 (Duplicate Tab)',
          icon: 'Code2',
          action: () => {
            const suffix = Date.now().toString(36).slice(-3).toUpperCase();
            controller.openView(`${viewId}-copy-${suffix}`, {
              templateId: viewSpec?.templateId || viewId,
              title: `${viewSpec?.title || viewId} (Copy)`,
              icon: viewSpec?.icon,
              badge: 'COPY',
              targetGroupId: groupId,
              params: { ...(viewSpec?.params || {}), entryPoint: `Copy_${suffix}` }
            });
          }
        },
        {
          id: 'ctx-toggle-dirty',
          label: viewSpec?.dirty
            ? '● 미저장 상태 해제 (Mark Saved)'
            : '● 미저장 상태로 표시 (Mark Dirty)',
          icon: 'Sparkles',
          action: () => controller.setViewDirty(viewId, !viewSpec?.dirty)
        }
      ]}
    />
  );
}

export default GameStudioExample;
