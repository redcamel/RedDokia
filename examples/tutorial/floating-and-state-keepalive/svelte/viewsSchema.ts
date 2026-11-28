import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import compassIcon from '../../../common/icons/compass.svg?raw';
import slidersIcon from '../../../common/icons/sliders.svg?raw';
import EdgeBarFloatPanel from './EdgeBarFloatPanel.svelte';
import ClosableTabPanel from './ClosableTabPanel.svelte';
import NonClosableTabPanel from './NonClosableTabPanel.svelte';

/**
 * [EN] View registry comparing non-closable (`closable: false`, URL icon), closable (`dirty: true`), and multi-tab EdgeBar floating panels in Svelte 5.
 * [KO] 닫기 불가(`closable: false`, URL 아이콘) · 닫기 가능(`dirty: true`) · 멀티 탭 에지바 3가지 플로팅 케이스를 비교하는 Svelte 5 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    // [EN] Non-closable tab with URL icon: hides close (×) button when floated or popped out
    // [KO] URL 아이콘이 적용된 닫기 불가 탭: 플로팅·팝아웃 시에도 닫기(×) 버튼이 숨겨집니다.
    id: 'non-closable-tab',
    title: 'Non-Closable Tab',
    icon: '../favicon.svg',
    closable: false,
    eagerMount: true,
    component: NonClosableTabPanel,
  },
  {
    // [EN] Standard closable dirty tab: shows dirty dot / close (×) button when floated or popped out
    // [KO] 미저장(`dirty: true`) 닫기 가능 탭: 플로팅·팝아웃 시 미저장 점(●)과 닫기(×) 버튼 동작을 확인합니다.
    id: 'closable-tab',
    title: 'Closable Tab',
    icon: RedDokiaIcons.Layers,
    dirty: true,
    eagerMount: true,
    component: ClosableTabPanel,
  },
  {
    // [EN] EdgeBar tool panel #1: floats with flat header (single), no close (×), and Dock Back to EdgeBar
    // [KO] 에지바 도구 패널 #1: 단일 플로팅 시 플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹으로 동작합니다.
    id: 'edgebar-panel',
    title: 'EdgeBar Panel',
    icon: compassIcon,
    component: EdgeBarFloatPanel,
  },
  {
    // [EN] EdgeBar tool panel #2: paired in `rightTopEdgeBar` to test multi-tab EdgeBar floating & redock
    // [KO] 에지바 도구 패널 #2: 멀티 탭 에지바 플로팅 및 개별/전체 복귀를 테스트합니다.
    id: 'edgebar-panel-2',
    title: 'EdgeBar Panel 2',
    icon: slidersIcon,
    component: EdgeBarFloatPanel,
  },
];
