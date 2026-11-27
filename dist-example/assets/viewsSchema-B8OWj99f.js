var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import DockTargetPanel from './DockTargetPanel.vue';
import FloatingControlPanel from './FloatingControlPanel.vue';
import StatefulCounterPanel from './StatefulCounterPanel.vue';

/**
 * [EN] View registry mapping the Stateful Counter, Floating Control Deck, and Dock Target panels in Vue 3.
 * [KO] Vue 3 환경에서 상태 보존 카운터, 플로팅 컨트롤 데크, 도킹 타겟 패널을 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'stateful-canvas',
    title: 'Stateful Counter',
    icon: RedDokiaIcons.Activity,
    closable: false,
    eagerMount: true,
    component: StatefulCounterPanel,
  },
  {
    id: 'floating-deck',
    title: 'Floating Control',
    icon: RedDokiaIcons.Layers,
    eagerMount: true,
    component: FloatingControlPanel,
  },
  {
    id: 'dock-target',
    title: 'Dock Target',
    icon: RedDokiaIcons.Compass,
    component: DockTargetPanel,
  },
];
`;export{e as default};