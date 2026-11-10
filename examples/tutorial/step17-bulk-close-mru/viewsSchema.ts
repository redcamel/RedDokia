import type { RedDokiaViewSchema } from 'reddokia/react';
import { BulkCloseMruPanel } from './panels';

export const step17ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'mru-pinned',
    title: 'Pinned Hub',
    icon: 'Shield',
    pinned: true,
    component: BulkCloseMruPanel
  },
  {
    id: 'mru-tab-a',
    title: 'Module_A.ts',
    icon: 'FileCode',
    component: BulkCloseMruPanel
  },
  {
    id: 'mru-tab-b',
    title: 'Module_B.ts',
    icon: 'FileCode',
    component: BulkCloseMruPanel
  },
  {
    id: 'mru-dirty-c',
    title: 'Unsaved_C.ts',
    icon: 'Flame',
    dirty: true,
    component: BulkCloseMruPanel
  },
  {
    id: 'mru-tab-d',
    title: 'Module_D.ts',
    icon: 'FileText',
    component: BulkCloseMruPanel
  }
];
