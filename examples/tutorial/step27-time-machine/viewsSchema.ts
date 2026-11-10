import type { RedDokiaViewSchema } from 'reddokia/react';
import { TmDocBPanel, TmMainPanel, TmSidebarPanel } from './panels';

export const step27ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'tm-sidebar',
    title: 'History Sidebar',
    icon: 'panel-left',
    component: TmSidebarPanel
  },
  {
    id: 'tm-main',
    title: 'Layout Time Machine',
    closable: false,
    component: TmMainPanel
  },
  {
    id: 'tm-doc-b',
    title: 'Secondary Doc',
    component: TmDocBPanel
  }
];
