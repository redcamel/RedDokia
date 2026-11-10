import type { RedDokiaLayoutSchema } from 'reddokia/react';

export const webgpuStudioLayoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      type: 'col',
      size: 250,
      minSize: 180,
      maxSize: 420,
      snap: true,
      children: [
        {
          type: 'group',
          id: 'studio-left-top',
          role: 'tool',
          edgeSlot: 'left-top',
          weight: 55,
          views: ['scene-hierarchy', 'entity-prefabs'],
          activeView: 'scene-hierarchy'
        },
        {
          type: 'group',
          id: 'studio-left-bottom',
          role: 'tool',
          edgeSlot: 'left-bottom',
          weight: 45,
          views: ['render-graph'],
          activeView: 'render-graph'
        }
      ]
    },
    {
      type: 'col',
      weight: 1,
      minSize: 360,
      children: [
        {
          type: 'group',
          id: 'studio-center-stage',
          role: 'document',
          centerStage: true,
          weight: 70,
          views: ['viewport-webgpu', 'shader-pbr-main'],
          activeView: 'viewport-webgpu'
        },
        {
          type: 'group',
          id: 'studio-bottom-dock',
          role: 'tool',
          edgeSlot: 'bottom',
          weight: 30,
          minSize: 130,
          snap: true,
          views: ['asset-drawer', 'gpu-profiler'],
          activeView: 'asset-drawer'
        }
      ]
    },
    {
      type: 'group',
      id: 'studio-right-inspector',
      role: 'tool',
      edgeSlot: 'right-top',
      size: 280,
      minSize: 210,
      maxSize: 450,
      snap: true,
      views: ['material-inspector', 'lighting-env'],
      activeView: 'material-inspector'
    }
  ]
};
