import React from 'react';
import {
  RedDokiaWorkbench,
  type EdgeSlot,
  type RedDokiaWorkbenchProps
} from 'reddokia';
import { webgpuStudioLayoutSchema } from './layoutSchema';
import { webgpuStudioViewsSchema } from './viewsSchema';

const WEBGPU_EDGE_DRAWER_SLOTS: EdgeSlot[] = ['bottom'];

const ADD_SHADER_BTN_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 32,
  padding: '6px 12px',
  borderRadius: 6,
  border: '1px solid color-mix(in srgb, var(--rd-accent) 42%, transparent)',
  backgroundColor: 'color-mix(in srgb, var(--rd-accent) 16%, transparent)',
  color: 'var(--rd-accent)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  fontWeight: 600,
  lineHeight: 1,
  cursor: 'pointer',
  whiteSpace: 'nowrap'
};

export function ShowcaseWebGpuStudioExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  return (
    <RedDokiaWorkbench
      title="RedDokia WebGPU 3D & Shader Studio"
      logoText="3D"
      storageKey="reddokia-showcase-webgpu-v2"
      responsiveCollapse
      edgeDrawerSlots={WEBGPU_EDGE_DRAWER_SLOTS}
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
            style={ADD_SHADER_BTN_STYLE}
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
      {...props}
    />
  );
}

export default ShowcaseWebGpuStudioExample;
