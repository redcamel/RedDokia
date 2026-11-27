import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import EdgeBarFloatPanel from './EdgeBarFloatPanel.svelte';
import ClosableTabPanel from './ClosableTabPanel.svelte';
import NonClosableTabPanel from './NonClosableTabPanel.svelte';

/**
 * [EN] View registry comparing non-closable (`closable: false`), closable, and EdgeBar-origin floating panels in Svelte 5.
 * [KO] 닫기 불가(`closable: false`) · 닫기 가능 · 에지바 출신 3가지 플로팅 케이스를 비교하는 Svelte 5 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    // [EN] Non-closable tab: hides close (×) button even when floated while preserving live state
    // [KO] 닫기 불가 탭: 플로팅되어도 닫기(×) 버튼이 숨겨지며 카운터/입력 상태가 그대로 보존됩니다.
    id: 'non-closable-tab',
    title: 'Non-Closable Tab',
    icon: RedDokiaIcons.Activity,
    closable: false,
    eagerMount: true,
    component: NonClosableTabPanel,
  },
  {
    // [EN] Standard closable tab: shows tab & floating window close (×) buttons when floated
    // [KO] 일반 닫기 가능 탭: 플로팅 시 탭과 플로팅 창 헤더에 닫기(×) 버튼이 표시됩니다.
    id: 'closable-tab',
    title: 'Closable Tab',
    icon: RedDokiaIcons.Layers,
    eagerMount: true,
    component: ClosableTabPanel,
  },
  {
    // [EN] EdgeBar tool panel: floats with a flat header, no close (×), and a Dock Back to EdgeBar button
    // [KO] 에지바 도구 패널: 플로팅 시 플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹 버튼으로 동작합니다.
    id: 'edgebar-panel',
    title: 'EdgeBar Panel',
    icon: RedDokiaIcons.Compass,
    component: EdgeBarFloatPanel,
  },
];
