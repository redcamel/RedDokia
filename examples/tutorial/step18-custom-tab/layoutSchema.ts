import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single group with 3 service telemetry tabs customized via `renderTab` / `mountTab`.
 * [KO] `renderTab` / `mountTab`으로 커스터마이징된 3개의 서비스 텔레메트리 탭을 담는 단일 그룹 레이아웃입니다.
 */
export const step18LayoutSchema: RedDokiaLayoutSchema = {
  id: 'ctab-root',
  type: 'row',
  children: [
    {
      id: 'ctab-stage',
      centerStage: true,
      // [EN] 3 service tabs displaying live health dots and latency badges in their tab headers
      // [KO] 탭 헤더에 실시간 상태 점과 지연시간 배지를 표시하는 3개의 서비스 탭
      views: ['ctab-api', 'ctab-worker', 'ctab-db'],
      weight: 100,
    },
  ],
};
