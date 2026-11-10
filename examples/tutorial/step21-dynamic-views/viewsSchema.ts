import type { RedDokiaViewSchema } from 'reddokia/react';
import { DynSpawnerPanel, DynTemplatePanel } from './panels';

export const step21ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dyn-spawner',
    title: 'Instance Spawner',
    closable: false,
    component: DynSpawnerPanel
  },
  {
    id: 'dyn-template',
    title: 'Template #0',
    badge: 'BASE',
    renamable: true,
    params: {
      entity: 'CameraRig',
      fov: 60,
      source: 'static-schema'
    },
    component: DynTemplatePanel
  }
];
