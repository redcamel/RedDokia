import type { RedDokiaViewSchema } from 'reddokia';
import RespBottomPanel from './RespBottomPanel';
import RespCenterPanel from './RespCenterPanel';
import RespLeftPanel from './RespLeftPanel';
import RespRightPanel from './RespRightPanel';

/**
 * [EN] View registry mapping the Step 28 responsive collapse panels to Vanilla DOM mount handlers.
 * [KO] Step 28 반응형 자동 접힘 패널들을 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
