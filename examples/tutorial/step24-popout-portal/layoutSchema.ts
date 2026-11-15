import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ center, right }` layout with a Popout Control Deck in `center` and a multi-tab monitor group in `right`.
 * [KO] 중앙 팝아웃 제어 데크(`center`)와 듀얼 모니터 OS 창으로 분리할 우측 모니터 탭 그룹(`right`)으로 구성됩니다.
 */
export const step24LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Primary stage hosting the popout portal controls
  // [KO] 팝아웃 컨트롤을 담는 중앙 영역
  center: ['pop-control'],

  // [EN] Right group whose tabs or entire group can be popped out to native OS browser windows
  // [KO] 개별 탭 또는 그룹 전체(`popoutGroup('right')`)를 새 브라우저 창으로 분리할 수 있는 우측 그룹
  right: {
    views: ['pop-monitor-a', 'pop-monitor-b'],
    size: 360,
  },
};
