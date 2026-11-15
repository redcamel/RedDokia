import type { RedDokiaViewSchema } from 'reddokia';
import RespBottomPanel from './RespBottomPanel.svelte';
import RespCenterPanel from './RespCenterPanel.svelte';
import RespLeftPanel from './RespLeftPanel.svelte';
import RespRightPanel from './RespRightPanel.svelte';

/**
 * [EN] View registry mapping the Step 28 responsive collapse panels to Svelte 5 components (`.svelte`).
 * [KO] Step 28 반응형 자동 접힘 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step28ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'resp-left-view',
    title: 'Left (<680px)',
    icon: 'panel-left',
    component: RespLeftPanel,
  },
  {
    id: 'resp-center-view',
    title: 'CenterStage',
    closable: false,
    component: RespCenterPanel,
  },
  {
    id: 'resp-bottom-view',
    title: 'Bottom (<480px H)',
    icon: 'terminal',
    component: RespBottomPanel,
  },
  {
    id: 'resp-right-view',
    title: 'Right (<920px)',
    icon: 'panel-right',
    component: RespRightPanel,
  },
];
