import type { RedDokiaViewSpec } from 'reddokia';
import { ZeroUnmountGuideView } from './views/ZeroUnmountGuideView';
import { StatefulLabView } from './views/StatefulLabView';

export const STEP3_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'zero-unmount-guide',
    title: '1. 다중 탭 & Zero-Unmount 원리',
    icon: 'Layers',
    badge: 'STEP 3',
    closable: false,
    component: ZeroUnmountGuideView
  },
  {
    id: 'state-tab-a',
    title: '실험실 탭 A (스톱워치)',
    icon: 'Activity',
    badge: 'LIVE',
    component: StatefulLabView,
    params: { label: 'Tab A · WebGL/Audio 시뮬레이터', accent: '#00CDD7' }
  },
  {
    id: 'state-tab-b',
    title: '실험실 탭 B (메모장)',
    icon: 'FileCode',
    component: StatefulLabView,
    params: { label: 'Tab B · 로컬 에디터 버퍼', accent: '#3574F0' }
  },
  {
    id: 'state-tab-c',
    title: '실험실 탭 C (카운터)',
    icon: 'Cpu',
    component: StatefulLabView,
    params: { label: 'Tab C · GPU 파티클 상태', accent: '#10B981' }
  }
];
