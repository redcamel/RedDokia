import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Step 24 layout schema: main control stage on the left and a multi-tab popout monitor group on the right.
 * [KO] Step 24 레이아웃 스키마: 좌측 메인 제어 스테이지와 우측 다중 탭 팝아웃 모니터 그룹으로 구성됩니다.
 */
export const step24LayoutSchema: RedDokiaLayoutSchema = {
  id: 'pop-root',
  // [EN] Horizontal root split separating control deck (58%) and monitor group (42%)
  // [KO] 제어 데크(58%)와 모니터 그룹(42%)을 나누는 루트 수평 분할
  type: 'row',
  children: [
    {
      id: 'pop-main-stage',
      // [EN] Protected primary stage hosting the popout portal controls
      // [KO] 팝아웃 포털 컨트롤을 호스팅하는 보호된 중심 스테이지
      centerStage: true,
      views: ['pop-control'],
      weight: 58,
    },
    {
      id: 'pop-side-group',
      // [EN] Secondary group whose tabs or entire group can be popped out to OS windows
      // [KO] 개별 탭 또는 그룹 전체를 OS 브라우저 창으로 분리할 수 있는 보조 그룹
      views: ['pop-monitor-a', 'pop-monitor-b'],
      weight: 42,
    },
  ],
};
