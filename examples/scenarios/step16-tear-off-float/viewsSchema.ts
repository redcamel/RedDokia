import { AppWindow, Move, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  TearoffCandidateAPanel,
  TearoffCandidateBPanel,
  TearoffGuidePanel
} from './panels';

export const step16ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'tearoff-guide',
    title: 'Tear-Off & Floating Lab',
    icon: AppWindow,
    closable: false,
    component: TearoffGuidePanel
  },
  {
    id: 'tearoff-floating-candidate-a',
    title: 'Tear-Off Panel A',
    icon: Move,
    badge: 'ALT+DRAG',
    component: TearoffCandidateAPanel
  },
  {
    id: 'tearoff-floating-candidate-b',
    title: 'Tear-Off Panel B',
    icon: Sparkles,
    badge: 'FLOAT',
    component: TearoffCandidateBPanel
  }
];
