import type { RedDokiaViewSchema } from 'reddokia';
import CanvasPanel from './CanvasPanel.vue';
import ExplorerPanel from './ExplorerPanel.vue';
import LayersPanel from './LayersPanel.vue';
import OutlinePanel from './OutlinePanel.vue';
import PropertiesPanel from './PropertiesPanel.vue';
import TerminalPanel from './TerminalPanel.vue';

/**
 * [EN] View registry mapping 5 peripheral `edgeSlot` tool views and 1 center canvas view to Vue 3 SFCs (`.vue`).
 * [KO] 5개 외곽 슬롯 도구 뷰와 1개 중앙 캔버스 뷰를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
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
