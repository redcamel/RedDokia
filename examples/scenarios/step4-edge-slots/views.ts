import type { RedDokiaViewSpec } from 'reddokia';
import { EdgeSlotsGuideView } from './views/EdgeSlotsGuideView';
import { EdgeToolSlotView } from './views/EdgeToolSlotView';

export const STEP4_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'edge-guide',
    title: '5-Corner EdgeSlot 가이드',
    icon: 'Compass',
    badge: 'STEP 4',
    closable: false,
    component: EdgeSlotsGuideView
  },
  {
    id: 'tool-left-top',
    title: 'Project (L-TOP)',
    icon: 'FolderTree',
    defaultRole: 'tool',
    component: EdgeToolSlotView,
    params: { slotName: 'left-top', desc: '좌측 상단 사이드 도구창' }
  },
  {
    id: 'tool-left-bottom',
    title: 'Outline (L-BTM)',
    icon: 'Layers',
    defaultRole: 'tool',
    component: EdgeToolSlotView,
    params: { slotName: 'left-bottom', desc: '좌측 하단 사이드 도구창' }
  },
  {
    id: 'tool-right-top',
    title: 'Inspector (R-TOP)',
    icon: 'Sliders',
    defaultRole: 'tool',
    component: EdgeToolSlotView,
    params: { slotName: 'right-top', desc: '우측 상단 속성 도구창' }
  },
  {
    id: 'tool-right-bottom',
    title: 'Preview (R-BTM)',
    icon: 'Eye',
    defaultRole: 'tool',
    component: EdgeToolSlotView,
    params: { slotName: 'right-bottom', desc: '우측 하단 보조 도구창' }
  },
  {
    id: 'tool-bottom',
    title: 'Console (Bottom)',
    icon: 'Terminal',
    badge: 'READY',
    defaultRole: 'tool',
    component: EdgeToolSlotView,
    params: { slotName: 'bottom', desc: '하단 상태바 연동 콘솔 독' }
  }
];
