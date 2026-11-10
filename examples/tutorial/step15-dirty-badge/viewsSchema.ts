import type { RedDokiaViewSchema } from 'reddokia/react';
import { DiagnosticsBadgePanel, DirtyDocPanel } from './panels';

export const step15ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dirty-doc',
    title: 'AppConfig.json',
    icon: 'FileCode',
    dirty: true,
    component: DirtyDocPanel
  },
  {
    id: 'dirty-problems',
    title: 'Diagnostics',
    icon: 'AlertCircle',
    badge: 3,
    component: DiagnosticsBadgePanel
  }
];
