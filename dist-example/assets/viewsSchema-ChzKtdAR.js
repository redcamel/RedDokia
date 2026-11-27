var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import MonitorAPanel from './MonitorAPanel';
import MonitorBPanel from './MonitorBPanel';
import PopControlPanel from './PopControlPanel';

/**
 * [EN] View registry mapping the Multi-Monitor OS Browser Window Popout panels to React functional components.
 * [KO] 멀티 모니터 OS 브라우저 창 팝아웃 패널들을 React 함수 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'control',
    title: 'Pop Control',
    icon: RedDokiaIcons.ExternalLink,
    closable: false,
    component: PopControlPanel,
  },
  {
    id: 'monitor-a',
    title: 'Monitor A',
    icon: RedDokiaIcons.Monitor,
    badge: 'SYNC',
    component: MonitorAPanel,
  },
  {
    id: 'monitor-b',
    title: 'Monitor B',
    icon: RedDokiaIcons.AppWindow,
    component: MonitorBPanel,
  },
];
`;export{e as default};