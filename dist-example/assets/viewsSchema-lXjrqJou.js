var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ServiceTabPanel from './ServiceTabPanel.svelte';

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