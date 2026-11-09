import { FileCode2, Lock, Pin } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  NormalClosableTabPanel,
  PinnedConfigTabPanel,
  PinnedHomeTabPanel
} from './panels';

export const step09ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'pinned-home-tab',
    title: 'Pinned Home',
    icon: Lock,
    pinned: true,
    closable: false,
    component: PinnedHomeTabPanel
  },
  {
    id: 'pinned-config-tab',
    title: 'tsconfig.json',
    icon: Pin,
    pinned: true,
    component: PinnedConfigTabPanel
  },
  {
    id: 'normal-closable-tab-1',
    title: 'Normal_Tab_1.ts',
    icon: FileCode2,
    component: NormalClosableTabPanel
  },
  {
    id: 'normal-closable-tab-2',
    title: 'Normal_Tab_2.ts',
    icon: FileCode2,
    component: NormalClosableTabPanel
  },
  {
    id: 'normal-closable-tab-3',
    title: 'Normal_Tab_3.ts',
    icon: FileCode2,
    component: NormalClosableTabPanel
  },
  {
    id: 'normal-closable-tab-4',
    title: 'Normal_Tab_4.ts',
    icon: FileCode2,
    component: NormalClosableTabPanel
  }
];
