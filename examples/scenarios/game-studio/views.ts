import type { RedDokiaViewSpec } from 'reddokia';
import { SceneTreeView } from './views/SceneTreeView';
import { Viewport3DView } from './views/Viewport3DView';
import { ShaderWgslView } from './views/ShaderWgslView';
import { EntityInspectorView } from './views/EntityInspectorView';
import { AssetDrawerView } from './views/AssetDrawerView';

export const STUDIO_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'scene-tree',
    title: '씬 계층구조 (Hierarchy)',
    icon: 'ListTree',
    defaultRole: 'tool',
    badge: 'SCENE',
    component: SceneTreeView
  },
  {
    id: 'viewport-3d',
    title: 'WebGPU 3D Viewport',
    icon: 'Frame',
    defaultRole: 'document',
    badge: 'GPU',
    pinned: true,
    component: Viewport3DView
  },
  {
    id: 'shader-wgsl',
    title: 'PBRSurface.wgsl',
    icon: 'Code2',
    defaultRole: 'document',
    badge: 'WGSL',
    component: ShaderWgslView
  },
  {
    id: 'entity-inspector',
    title: '엔티티 인스펙터 (Inspector)',
    icon: 'Cpu',
    defaultRole: 'tool',
    badge: 'PROP',
    component: EntityInspectorView
  },
  {
    id: 'asset-drawer',
    title: '에셋 브라우저 & 렌더 통계',
    icon: 'Terminal',
    defaultRole: 'tool',
    badge: 'ASSETS',
    component: AssetDrawerView
  }
];
