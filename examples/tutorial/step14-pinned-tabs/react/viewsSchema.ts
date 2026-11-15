import type { RedDokiaViewSchema } from 'reddokia';
import PinnedTabsPanel from './PinnedTabsPanel';

/**
 * [EN] View registry mapping 2 pinned tabs and 6 standard tabs to the shared React panel component.
 * [KO] 고정 탭 2개와 일반 탭 6개를 공통 React 함수 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step14ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'pin-home',
    title: 'Overview',
    icon: 'Layout',
    // [EN] Anchored to the left of the tab strip and protected from closing
    // [KO] 탭바 좌측에 고정되며 닫기 버튼이 비활성화된 탭
    pinned: true,
    closable: false,
    component: PinnedTabsPanel,
  },
  {
    id: 'pin-metrics',
    title: 'GPU Telemetry',
    icon: 'Gauge',
    pinned: true,
    component: PinnedTabsPanel,
  },
  {
    id: 'pin-tab-1',
    title: 'MeshLoader.ts',
    icon: 'FileCode',
    component: PinnedTabsPanel,
  },
  {
    id: 'pin-tab-2',
    title: 'ShadowAtlas.ts',
    icon: 'Layers',
    component: PinnedTabsPanel,
  },
  {
    id: 'pin-tab-3',
    title: 'PostProcess.ts',
    icon: 'Sparkles',
    component: PinnedTabsPanel,
  },
  {
    id: 'pin-tab-4',
    title: 'FrameGraph.ts',
    icon: 'GitBranch',
    component: PinnedTabsPanel,
  },
  {
    id: 'pin-tab-5',
    title: 'ComputeCull.wgsl',
    icon: 'Cpu',
    component: PinnedTabsPanel,
  },
  {
    id: 'pin-tab-6',
    title: 'AudioMixer.ts',
    icon: 'Activity',
    component: PinnedTabsPanel,
  },
];
