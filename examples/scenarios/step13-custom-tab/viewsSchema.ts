import { Activity, Sparkles, Terminal } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  CustomBuildPipelinePanel,
  CustomMetricsPanel,
  CustomTabGuidePanel
} from './panels';

export const step13ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'custom-tab-guide',
    title: 'Custom renderTab & Slots',
    icon: Sparkles,
    badge: 'READY',
    closable: false,
    renamable: true,
    component: CustomTabGuidePanel
  },
  {
    id: 'custom-build-pipeline',
    title: 'CI_Pipeline_Runner.yml',
    icon: Terminal,
    badge: 'PASS',
    renamable: true,
    component: CustomBuildPipelinePanel
  },
  {
    id: 'custom-metrics-panel',
    title: 'Live Diagnostics',
    icon: Activity,
    badge: 'LIVE',
    component: CustomMetricsPanel
  }
];
