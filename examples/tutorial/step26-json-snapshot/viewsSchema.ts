import type { RedDokiaViewSchema } from 'reddokia/react';
import { SnapSandboxAPanel, SnapSandboxBPanel, SnapSerializerPanel } from './panels';

export const step26ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'snap-serializer',
    title: 'JSON Snapshot Studio',
    closable: false,
    component: SnapSerializerPanel
  },
  {
    id: 'snap-sandbox-a',
    title: 'Sandbox A',
    component: SnapSandboxAPanel
  },
  {
    id: 'snap-sandbox-b',
    title: 'Sandbox B',
    component: SnapSandboxBPanel
  }
];
