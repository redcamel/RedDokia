import type { RedDokiaViewSpec } from 'reddokia';
import { NestedSchemaGuideView } from './views/NestedSchemaGuideView';
import { TopLeftView, TopRightView, BottomSpanView } from './views/GridCellViews';

export const STEP2_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'nested-guide',
    title: '1. 중첩 그리드 & Root-Edge 가이드',
    icon: 'LayoutGrid',
    badge: 'STEP 2',
    closable: false,
    component: NestedSchemaGuideView
  },
  {
    id: 'cell-top-left',
    title: '좌측 패널 (snap: true)',
    icon: 'FolderTree',
    closable: false,
    component: TopLeftView
  },
  {
    id: 'cell-top-right',
    title: '우측 상단 셀',
    icon: 'Sliders',
    closable: false,
    component: TopRightView
  },
  {
    id: 'cell-bottom',
    title: '하단 가로지르기 셀 (minSize: 130)',
    icon: 'Terminal',
    closable: false,
    component: BottomSpanView
  }
];
