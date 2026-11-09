import { FileCode2, Layers, ShieldAlert } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  EphemeralTool1Panel,
  EphemeralTool2Panel,
  StageDocMainPanel,
  StageDocSubPanel
} from './panels';

export const step04ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'stage-doc-main',
    title: 'CenterStage_Guide.tsx',
    icon: ShieldAlert,
    component: StageDocMainPanel
  },
  {
    id: 'stage-doc-sub',
    title: 'Secondary_Doc.ts',
    icon: FileCode2,
    component: StageDocSubPanel
  },
  {
    id: 'ephemeral-tool-1',
    title: 'Tool A (Auto-Prune)',
    icon: Layers,
    component: EphemeralTool1Panel
  },
  {
    id: 'ephemeral-tool-2',
    title: 'Tool B (Auto-Prune)',
    icon: Layers,
    component: EphemeralTool2Panel
  }
];
