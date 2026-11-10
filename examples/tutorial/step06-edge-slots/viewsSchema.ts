import type { RedDokiaViewSchema } from 'reddokia/react';
import {
  EdgeCanvasPanel,
  EdgeExplorerPanel,
  EdgeLayersPanel,
  EdgeOutlinePanel,
  EdgePropsPanel,
  EdgeTerminalPanel,
} from './panels';

export const step06ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'edge-explorer', title: 'Explorer', icon: 'FolderTree', defaultRole: 'tool', component: EdgeExplorerPanel },
  { id: 'edge-outline', title: 'Outline', icon: 'ListTree', defaultRole: 'tool', component: EdgeOutlinePanel },
  { id: 'edge-canvas', title: 'MainStage.tsx', icon: 'Monitor', defaultRole: 'document', component: EdgeCanvasPanel },
  { id: 'edge-terminal', title: 'Terminal', icon: 'Terminal', defaultRole: 'tool', component: EdgeTerminalPanel },
  { id: 'edge-props', title: 'Properties', icon: 'Sliders', defaultRole: 'tool', component: EdgePropsPanel },
  { id: 'edge-layers', title: 'Layers', icon: 'Layers', defaultRole: 'tool', component: EdgeLayersPanel },
];
