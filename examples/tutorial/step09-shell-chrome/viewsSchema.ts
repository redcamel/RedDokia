import type { RedDokiaViewSchema } from 'reddokia/react';
import { ChromeEditorPanel, ChromeNavPanel } from './panels';

export const step09ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'chrome-nav',
    title: 'Workspace',
    icon: 'FolderTree',
    defaultRole: 'tool',
    component: ChromeNavPanel,
  },
  {
    id: 'chrome-editor',
    title: 'AppShell.tsx',
    icon: 'AppWindow',
    defaultRole: 'document',
    component: ChromeEditorPanel,
  },
];
