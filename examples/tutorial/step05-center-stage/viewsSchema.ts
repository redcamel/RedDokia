import type { RedDokiaViewSchema } from 'reddokia/react';
import { CenterDocPanel, EphemeralToolPanel } from './panels';

export const step05ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'cs-tool-a',
    title: 'Scratchpad A',
    icon: 'Wrench',
    defaultRole: 'tool',
    component: EphemeralToolPanel,
  },
  {
    id: 'cs-tool-b',
    title: 'Scratchpad B',
    icon: 'Puzzle',
    defaultRole: 'tool',
    component: EphemeralToolPanel,
  },
  {
    id: 'cs-doc-1',
    title: 'SceneGraph.tsx',
    icon: 'FileCode',
    defaultRole: 'document',
    component: CenterDocPanel,
  },
  {
    id: 'cs-doc-2',
    title: 'ShaderPass.wgsl',
    icon: 'Code2',
    defaultRole: 'document',
    component: CenterDocPanel,
  },
];
