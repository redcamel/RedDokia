import type { RedDokiaViewSpec } from 'reddokia';
import { CustomSlotsGuideView } from './views/CustomSlotsGuideView';
import { ContextMenuDemoView } from './views/ContextMenuDemoView';

export const STEP7_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'custom-slots-guide',
    title: '1. 헤더 액션 & 컨텍스트 메뉴 확장',
    icon: 'Sliders',
    badge: 'STEP 7',
    closable: false,
    component: CustomSlotsGuideView
  },
  {
    id: 'demo-script-1',
    title: 'RenderPipeline.ts',
    icon: 'FileCode',
    badge: 'TS',
    component: ContextMenuDemoView,
    params: { scriptName: 'RenderPipeline.ts' }
  },
  {
    id: 'demo-script-2',
    title: 'PostProcess.wgsl',
    icon: 'Sparkles',
    badge: 'WGSL',
    component: ContextMenuDemoView,
    params: { scriptName: 'PostProcess.wgsl' }
  }
];
