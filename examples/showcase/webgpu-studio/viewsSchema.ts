import {
  Activity,
  Box,
  FileCode2,
  FolderKanban,
  GitBranch,
  Layers,
  Sliders,
  Sparkles,
  Sun
} from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia/react';
import {
  AssetDrawerPanel,
  EntityPrefabsPanel,
  GpuProfilerPanel,
  LightingEnvPanel,
  MaterialInspectorPanel,
  RenderGraphPanel,
  SceneHierarchyPanel,
  ShaderPbrMainPanel,
  WebGpuViewportPanel
} from './panels';

export const webgpuStudioViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'viewport-webgpu',
    title: '3D Stage Viewport',
    icon: Box,
    pinned: true,
    closable: false,
    component: WebGpuViewportPanel
  },
  {
    id: 'shader-pbr-main',
    title: 'PBR_Surface.wgsl',
    icon: FileCode2,
    badge: 'WGSL',
    renamable: true,
    component: ShaderPbrMainPanel
  },
  {
    id: 'scene-hierarchy',
    title: 'Scene Graph',
    icon: Layers,
    component: SceneHierarchyPanel
  },
  {
    id: 'entity-prefabs',
    title: 'Prefabs',
    icon: Sparkles,
    component: EntityPrefabsPanel
  },
  {
    id: 'render-graph',
    title: 'Render Passes',
    icon: GitBranch,
    component: RenderGraphPanel
  },
  {
    id: 'asset-drawer',
    title: 'Asset Browser (Slide-Over Drawer)',
    icon: FolderKanban,
    component: AssetDrawerPanel
  },
  {
    id: 'gpu-profiler',
    title: 'GPU Telemetry',
    icon: Activity,
    badge: '60 FPS',
    component: GpuProfilerPanel
  },
  {
    id: 'material-inspector',
    title: 'Inspector',
    icon: Sliders,
    component: MaterialInspectorPanel
  },
  {
    id: 'lighting-env',
    title: 'Environment',
    icon: Sun,
    component: LightingEnvPanel
  }
];
