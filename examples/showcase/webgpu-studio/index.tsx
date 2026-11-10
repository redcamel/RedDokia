import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import 'reddokia/style.css';
import { webgpuStudioLayoutSchema } from './layoutSchema';
import { webgpuStudioViewsSchema } from './viewsSchema';

export function ShowcaseWebGpuStudioExample() {
  return (
    <RedDokiaWorkbench
      title="RedDokia WebGPU 3D & Shader Studio"
      logoText="3D"
      storageKey="reddokia-showcase-webgpu-v2"
      responsiveCollapse
      edgeDrawerSlots={['bottom']}
      views={webgpuStudioViewsSchema}
      defaultLayout={webgpuStudioLayoutSchema}
      renderGroupHeaderActions={({ group, controller }) =>
        group.role === 'document' ? (
          <button
            type="button"
            onClick={() => {
              const suffix = Date.now().toString(36).slice(-3).toUpperCase();
              controller.openView(`shader-${suffix}`, {
                templateId: 'shader-pbr-main',
                title: `Pass_${suffix}.wgsl`,
                badge: 'WGSL',
                renamable: true,
                targetGroupId: group.id,
                params: { entryPoint: `fs_pass_${suffix.toLowerCase()}` }
              });
            }}
            title="현재 에디터 그룹에 새 WGSL 셰이더 탭 동적 생성"
            className="h-6 px-2.5 rounded-[6px] bg-[#3574F0]/20 hover:bg-[#3574F0] text-[12px] font-mono font-medium text-[#70A7FF] hover:text-white transition-colors"
          >
            + WGSL
          </button>
        ) : null
      }
      getTabContextMenuItems={({ viewId, viewSpec, controller }) => [
        {
          id: 'ctx-toggle-dirty',
          label: viewSpec?.dirty
            ? '● 미저장 표시 해제 (Mark Saved)'
            : '● 미저장 상태로 표시 (Mark Dirty)',
          icon: 'Sparkles',
          action: () => controller.setViewDirty(viewId, !viewSpec?.dirty)
        }
      ]}
    />
  );
}

export default ShowcaseWebGpuStudioExample;
