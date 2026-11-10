import type { RedDokiaViewSchema } from 'reddokia/react';
import { InlineRenamePanel } from './panels';

export const step13ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'ren-shader-a',
    title: 'Untitled_Pass.wgsl',
    icon: 'Sparkles',
    renamable: true,
    component: InlineRenamePanel
  },
  {
    id: 'ren-shader-b',
    title: 'PostFX_Bloom.wgsl',
    icon: 'Wand2',
    renamable: true,
    component: InlineRenamePanel
  },
  {
    id: 'ren-locked-config',
    title: 'readonly.lock',
    icon: 'Lock',
    renamable: false,
    closable: false,
    component: InlineRenamePanel
  }
];
