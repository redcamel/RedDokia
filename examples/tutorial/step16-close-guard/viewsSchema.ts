import type { RedDokiaViewSchema } from 'reddokia/react';
import { CloseGuardPanel } from './panels';

export const step16ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'guard-unsaved-doc',
    title: 'Unsaved_Draft.ts',
    icon: 'FileCode',
    dirty: true,
    component: CloseGuardPanel
  },
  {
    id: 'guard-clean-doc',
    title: 'Saved_Notes.md',
    icon: 'FileText',
    dirty: false,
    component: CloseGuardPanel
  }
];
