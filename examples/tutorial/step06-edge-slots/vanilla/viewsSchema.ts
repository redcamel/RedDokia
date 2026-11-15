import type { RedDokiaViewSchema } from 'reddokia';
import CanvasPanel from './CanvasPanel';
import ExplorerPanel from './ExplorerPanel';
import LayersPanel from './LayersPanel';
import OutlinePanel from './OutlinePanel';
import PropertiesPanel from './PropertiesPanel';
import TerminalPanel from './TerminalPanel';

/**
 * [EN] View registry mapping 5 peripheral `edgeSlot` tool views and 1 center canvas view to Vanilla DOM mount handlers.
 * [KO] 5개 외곽 슬롯 도구 뷰와 1개 중앙 캔버스 뷰를 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
