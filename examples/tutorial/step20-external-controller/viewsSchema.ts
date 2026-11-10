import type { RedDokiaViewSchema } from 'reddokia/react';
import { ExternalControlledPanel } from './panels';

export const step20ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'ext-nav',
    title: 'Project Nav',
    icon: 'ListTree',
    component: ExternalControlledPanel
  },
  {
    id: 'ext-editor',
    title: 'Main Code Stage',
    icon: 'Code2',
    component: ExternalControlledPanel
  },
  {
    id: 'ext-preview',
    title: 'Live Canvas',
    icon: 'Monitor',
    component: ExternalControlledPanel
  }
];
