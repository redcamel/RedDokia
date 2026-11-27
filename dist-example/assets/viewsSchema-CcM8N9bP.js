var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import MonitorAPanel from './MonitorAPanel.vue';
import MonitorBPanel from './MonitorBPanel.vue';
import PopControlPanel from './PopControlPanel.vue';

/**
 * [EN] View registry mapping the Multi-Monitor OS Browser Window Popout panels in Vue 3.
 * [KO] Vue 3 환경에서 멀티 모니터 팝아웃 창 패널들을 매핑하는 뷰 레지스트리입니다.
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