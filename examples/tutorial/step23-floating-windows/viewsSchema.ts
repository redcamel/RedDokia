import type { RedDokiaViewSchema } from 'reddokia/react';
import { FltInspectorAPanel, FltInspectorBPanel, FltWorkspacePanel } from './panels';

export const step23ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'flt-workspace',
    title: 'Floating Control Deck',
    closable: false,
    component: FltWorkspacePanel
  },
  {
    id: 'flt-inspector-a',
    title: 'Inspector A',
    component: FltInspectorAPanel
  },
  {
    id: 'flt-inspector-b',
    title: 'Inspector B',
    component: FltInspectorBPanel
  }
];
