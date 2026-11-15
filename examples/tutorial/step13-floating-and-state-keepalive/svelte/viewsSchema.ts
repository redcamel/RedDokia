import type { RedDokiaViewSchema } from 'reddokia';
import DockTargetPanel from './DockTargetPanel.svelte';
import FloatingControlPanel from './FloatingControlPanel.svelte';
import StatefulCounterPanel from './StatefulCounterPanel.svelte';

/**
 * [EN] View registry mapping the Stateful Counter, Floating Control Deck, and Dock Target panels in Svelte 5.
 * [KO] Svelte 5 환경에서 상태 보존 카운터, 플로팅 컨트롤 데크, 도킹 타겟 패널을 매핑하는 뷰 레지스트리입니다.
 */
export const step13ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'stateful-canvas',
    title: 'Stateful Counter & Input',
    icon: 'Activity',
    closable: false,
    eagerMount: true,
    component: StatefulCounterPanel,
  },
  {
    id: 'floating-deck',
    title: 'Floating Controls',
    icon: 'Layers',
    eagerMount: true,
    component: FloatingControlPanel,
  },
  {
    id: 'dock-target',
    title: 'Dock Target',
    icon: 'Compass',
    component: DockTargetPanel,
  },
];
