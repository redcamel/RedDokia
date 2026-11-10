import type { RedDokiaViewSchema } from 'reddokia/react';
import { PinnedTabsPanel } from './panels';

export const step14ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'pin-home',
    title: 'Overview',
    icon: 'Layout',
    pinned: true,
    closable: false,
    component: PinnedTabsPanel
  },
  {
    id: 'pin-metrics',
    title: 'GPU Telemetry',
    icon: 'Gauge',
    pinned: true,
    component: PinnedTabsPanel
  },
  {
    id: 'pin-tab-1',
    title: 'MeshLoader.ts',
    icon: 'FileCode',
    component: PinnedTabsPanel
  },
  {
    id: 'pin-tab-2',
    title: 'ShadowAtlas.ts',
    icon: 'Layers',
    component: PinnedTabsPanel
  },
  {
    id: 'pin-tab-3',
    title: 'PostProcess.ts',
    icon: 'Sparkles',
    component: PinnedTabsPanel
  },
  {
    id: 'pin-tab-4',
    title: 'FrameGraph.ts',
    icon: 'GitBranch',
    component: PinnedTabsPanel
  },
  {
    id: 'pin-tab-5',
    title: 'ComputeCull.wgsl',
    icon: 'Cpu',
    component: PinnedTabsPanel
  },
  {
    id: 'pin-tab-6',
    title: 'AudioMixer.ts',
    icon: 'Activity',
    component: PinnedTabsPanel
  }
];
