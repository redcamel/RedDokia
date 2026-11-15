import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single `center` group with 3 service telemetry tabs customized via `renderTab` / `mountTab`.
 * [KO] `renderTab` / `mountTab`으로 탭 디자인을 커스텀한 3개의 서비스 탭을 `center`에 배치합니다.
 */
export const step18LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] 3 service tabs displaying live health dots and latency badges in their tab headers
  // [KO] 탭 헤더에 실시간 상태 점과 지연시간 배지를 표시하는 3개의 서비스 탭
  center: ['ctab-api', 'ctab-worker', 'ctab-db'],
};
