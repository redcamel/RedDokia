var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ServiceTabPanel from './ServiceTabPanel';

/**
 * [EN] View registry mapping 3 tabs with baseline metadata (\`baseTitle\`, \`baseIcon\`) to demonstrate right-click custom context menu actions.
 * [KO] 우클릭 커스텀 컨텍스트 메뉴 액션을 시연하기 위해 기본 메타데이터(\`baseTitle\`, \`baseIcon\`)를 가진 3개 탭을 등록하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'api-gateway',
    title: 'API Gateway',
    icon: RedDokiaIcons.Activity,
    params: {
      baseTitle: 'API Gateway',
      baseIcon: RedDokiaIcons.Activity,
      lastAction: 'Right-click a tab header above to run a custom action',
    },
    component: ServiceTabPanel,
  },
  {
    id: 'auth-worker',
    title: 'Auth Worker',
    icon: RedDokiaIcons.Shield,
    params: {
      baseTitle: 'Auth Worker',
      baseIcon: RedDokiaIcons.Shield,
      lastAction: 'Right-click a tab header above to run a custom action',
    },
    component: ServiceTabPanel,
  },
  {
    id: 'runtime-logs',
    title: 'Runtime Logs',
    icon: RedDokiaIcons.Terminal,
    params: {
      baseTitle: 'Runtime Logs',
      baseIcon: RedDokiaIcons.Terminal,
      lastAction: 'Right-click a tab header above to run a custom action',
    },
    component: ServiceTabPanel,
  },
];
`;export{e as default};