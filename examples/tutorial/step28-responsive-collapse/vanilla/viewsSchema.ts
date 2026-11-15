import type { RedDokiaViewSchema } from 'reddokia';
import BottomPanel from './BottomPanel';
import CenterPanel from './CenterPanel';
import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';

/**
 * [EN] View registry mapping the Step 28 responsive collapse panels to Vanilla DOM mount handlers.
 * [KO] Step 28 반응형 자동 접힘 패널들을 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
