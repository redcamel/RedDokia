import type { RedDokiaViewSchema } from 'reddokia';
import CanvasPanel from './CanvasPanel.svelte';
import ExplorerPanel from './ExplorerPanel.svelte';
import LayersPanel from './LayersPanel.svelte';
import OutlinePanel from './OutlinePanel.svelte';
import PropertiesPanel from './PropertiesPanel.svelte';
import TerminalPanel from './TerminalPanel.svelte';

/**
 * [EN] View registry mapping 5 peripheral `edgeSlot` tool views and 1 center canvas view to Svelte 5 components (`.svelte`).
 * [KO] 5개 외곽 슬롯 도구 뷰와 1개 중앙 캔버스 뷰를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step06ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    icon: 'FolderTree',
    defaultRole: 'tool',
    component: ExplorerPanel,
  },
  {
    id: 'outline',
    title: 'Outline',
    icon: 'ListTree',
    defaultRole: 'tool',
    component: OutlinePanel,
  },
  {
    id: 'canvas',
    title: 'MainStage.tsx',
    icon: 'Monitor',
    defaultRole: 'document',
    component: CanvasPanel,
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: 'Terminal',
    defaultRole: 'tool',
    component: TerminalPanel,
  },
  {
    id: 'properties',
    title: 'Properties',
    icon: 'Sliders',
    defaultRole: 'tool',
    component: PropertiesPanel,
  },
  {
    id: 'layers',
    title: 'Layers',
    icon: 'Layers',
    defaultRole: 'tool',
    component: LayersPanel,
  },
];
