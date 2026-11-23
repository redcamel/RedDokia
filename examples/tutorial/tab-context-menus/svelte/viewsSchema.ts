import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ServiceTabPanel from './ServiceTabPanel.svelte';

/**
 * [EN] View registry mapping 3 service telemetry tabs (with initial `params`) to ServiceTabPanel.svelte.
 * [KO] 초기 `params`가 설정된 3개의 서비스 탭을 `ServiceTabPanel.svelte`와 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'api-gateway',
    title: 'Service Tab (API)',
    icon: RedDokiaIcons.Activity,
    params: { status: 'healthy', latency: '12ms' },
    component: ServiceTabPanel,
  },
  {
    id: 'auth-worker',
    title: 'Service Tab (Auth)',
    icon: RedDokiaIcons.Shield,
    params: { status: 'warning', latency: '84ms' },
    component: ServiceTabPanel,
  },
  {
    id: 'runtime-logs',
    title: 'Service Tab (Logs)',
    icon: RedDokiaIcons.Terminal,
    params: { status: 'healthy', latency: '4ms' },
    component: ServiceTabPanel,
  },
];
