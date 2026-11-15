import type { RedDokiaViewSchema } from 'reddokia';
import BottomPanel from './BottomPanel.vue';
import CenterPanel from './CenterPanel.vue';
import LeftPanel from './LeftPanel.vue';
import RightPanel from './RightPanel.vue';

/**
 * [EN] View registry mapping the Step 28 responsive collapse panels to Vue 3 Single-File Components (`.vue`).
 * [KO] Step 28 반응형 자동 접힘 패널들을 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step28ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'left',
    title: 'Left (<680px)',
    icon: 'panel-left',
    component: LeftPanel,
  },
  {
    id: 'center',
    title: 'CenterStage',
    closable: false,
    component: CenterPanel,
  },
  {
    id: 'bottom',
    title: 'Bottom (<480px H)',
    icon: 'terminal',
    component: BottomPanel,
  },
  {
    id: 'right',
    title: 'Right (<920px)',
    icon: 'panel-right',
    component: RightPanel,
  },
];
