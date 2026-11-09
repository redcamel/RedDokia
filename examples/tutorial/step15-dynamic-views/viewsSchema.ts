import { Code2, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  DynamicInstanceTemplatePanel,
  DynamicSpawnerGuidePanel
} from './panels';

export const step15ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dynamic-spawner-guide',
    title: 'Dynamic View Factory',
    icon: Sparkles,
    closable: false,
    component: DynamicSpawnerGuidePanel
  },
  {
    id: 'dynamic-instance-template',
    title: 'Dynamic Template',
    icon: Code2,
    renamable: true,
    component: DynamicInstanceTemplatePanel
  }
];
