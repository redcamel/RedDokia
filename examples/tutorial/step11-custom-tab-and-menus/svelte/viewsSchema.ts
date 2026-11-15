import type { RedDokiaViewSchema } from 'reddokia';
import ServiceTabPanel from './ServiceTabPanel.svelte';

/**
 * [EN] View registry mapping 3 service telemetry tabs (with initial `params`) to the Svelte 5 component (`.svelte`).
 * [KO] 초기 `params`가 설정된 3개의 서비스 텔레메트리 탭을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step11ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'api-gateway',
    title: 'API Gateway',
    icon: 'Activity',
    params: { status: 'healthy', latency: '12ms' },
    component: ServiceTabPanel,
  },
  {
    id: 'auth-worker',
    title: 'Auth Worker',
    icon: 'ShieldAlert',
    params: { status: 'warning', latency: '84ms' },
    component: ServiceTabPanel,
  },
  {
    id: 'runtime-logs',
    title: 'Runtime Logs',
    icon: 'Terminal',
    params: { status: 'healthy', latency: '4ms' },
    component: ServiceTabPanel,
  },
];
