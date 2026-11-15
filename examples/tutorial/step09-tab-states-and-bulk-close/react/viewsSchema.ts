import type { RedDokiaViewSchema } from 'reddokia';
import TabStateControlPanel from './TabStateControlPanel';

/**
 * [EN] View registry mapping pinned, dirty/badged, and saved tabs to the React control panel component.
 * [KO] 고정 탭(`pinned`), 미저장/배지 탭(`dirty`, `badge`), 일반 저장 탭을 React 제어 패널 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step09ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dashboard',
    title: 'Pinned Config',
    icon: 'Pin',
    pinned: true,
    closable: false,
    component: TabStateControlPanel,
  },
  {
    id: 'shader-dirty',
    title: 'Shader.wgsl',
    icon: 'Flame',
    dirty: true,
    badge: 3,
    component: TabStateControlPanel,
  },
  {
    id: 'scene-saved',
    title: 'Scene.tsx',
    icon: 'FileCode',
    component: TabStateControlPanel,
  },
  {
    id: 'utils-saved',
    title: 'mathUtils.ts',
    icon: 'FileText',
    component: TabStateControlPanel,
  },
];
