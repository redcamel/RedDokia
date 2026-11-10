import type { RedDokiaViewSchema } from 'reddokia/react';
import { PersEditorPanel, PersNotesPanel, PersSidebarPanel } from './panels';

export const step25ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'pers-sidebar',
    title: 'Explorer',
    closable: false,
    component: PersSidebarPanel
  },
  {
    id: 'pers-editor',
    title: 'Persistence Guide',
    component: PersEditorPanel
  },
  {
    id: 'pers-notes',
    title: 'Scratchpad',
    component: PersNotesPanel
  }
];
