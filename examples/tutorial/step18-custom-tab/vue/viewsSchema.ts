import type { RedDokiaViewSchema } from 'reddokia';
import CustomTabServicePanel from './CustomTabServicePanel.vue';

/**
 * [EN] View registry mapping 3 service telemetry tabs (with initial `params`) to the Vue 3 SFC (`.vue`).
 * [KO] 초기 `params`가 설정된 3개의 서비스 텔레메트리 뷰 ID를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step18ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'api-gateway',
    title: 'API Gateway',
    icon: 'Globe',
    component: CustomTabServicePanel,
    params: { status: 'healthy', latency: '12ms' },
  },
  {
    id: 'shader-worker',
    title: 'Shader Worker',
    icon: 'Cpu',
    component: CustomTabServicePanel,
    params: { status: 'warning', latency: '84ms' },
  },
  {
    id: 'cache-db',
    title: 'Asset Cache DB',
    icon: 'Database',
    component: CustomTabServicePanel,
    params: { status: 'healthy', latency: '4ms' },
  },
];
