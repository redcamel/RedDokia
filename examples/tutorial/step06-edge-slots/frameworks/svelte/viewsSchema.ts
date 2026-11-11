import type { RedDokiaViewSchema } from 'reddokia';
import EdgeCanvasPanel from './EdgeCanvasPanel.svelte';
import EdgeExplorerPanel from './EdgeExplorerPanel.svelte';
import EdgeLayersPanel from './EdgeLayersPanel.svelte';
import EdgeOutlinePanel from './EdgeOutlinePanel.svelte';
import EdgePropsPanel from './EdgePropsPanel.svelte';
import EdgeTerminalPanel from './EdgeTerminalPanel.svelte';

/**
 * [EN] View registry mapping 5 peripheral `edgeSlot` tool views and 1 center canvas view to Svelte 5 components (`.svelte`).
 * [KO] 5개 외곽 슬롯 도구 뷰와 1개 중앙 캔버스 뷰를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step06ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'edge-explorer',
    title: 'Explorer',
    icon: 'FolderTree',
    defaultRole: 'tool',
    component: EdgeExplorerPanel,
  },
  {
    id: 'edge-outline',
    title: 'Outline',
    icon: 'ListTree',
    defaultRole: 'tool',
    component: EdgeOutlinePanel,
  },
  {
    id: 'edge-canvas',
    title: 'MainStage.tsx',
    icon: 'Monitor',
    defaultRole: 'document',
    component: EdgeCanvasPanel,
  },
  {
    id: 'edge-terminal',
    title: 'Terminal',
    icon: 'Terminal',
    defaultRole: 'tool',
    component: EdgeTerminalPanel,
  },
  {
    id: 'edge-props',
    title: 'Properties',
    icon: 'Sliders',
    defaultRole: 'tool',
    component: EdgePropsPanel,
  },
  {
    id: 'edge-layers',
    title: 'Layers',
    icon: 'Layers',
    defaultRole: 'tool',
    component: EdgeLayersPanel,
  },
];
