import { AlertCircle, ShieldAlert } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { GuardGuideTabPanel, GuardUnsavedShaderPanel } from './panels';

export const step11ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'guard-guide-tab',
    title: 'Async Close Guard Lab',
    icon: ShieldAlert,
    closable: false,
    component: GuardGuideTabPanel
  },
  {
    id: 'guard-unsaved-shader',
    title: 'Unsaved_Scene.json',
    icon: AlertCircle,
    dirty: true,
    badge: 'UNSAVED',
    component: GuardUnsavedShaderPanel
  }
];
