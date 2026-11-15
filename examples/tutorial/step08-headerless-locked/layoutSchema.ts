import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Pair an interactive `center` tab group with a headerless & locked `right` kiosk group (`showHeader: false`, `locked: true`).
 * [KO] 일반 탭 그룹(`center`) 옆에 36px 탭 바를 숨기고(`showHeader: false`) 외부 드롭·분할을 잠근(`locked: true`) 키오스크 그룹(`right`)을 배치합니다.
 */
export const step08LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Interactive control group with visible tab header
  // [KO] 탭 헤더가 표시되고 드래그가 가능한 중앙 컨트롤 그룹
  center: {
    views: ['hl-control-view', 'hl-extra-tab'],
    size: 500,
  },

  // [EN] Headerless & locked kiosk group (`showHeader: false`, `locked: true`)
  // [KO] 탭 헤더를 숨기고(`showHeader: false`) 외부 탭 병합·분할을 차단(`locked: true`)한 우측 키오스크 그룹
  right: {
    views: ['hl-kiosk-telemetry'],
    size: 500,
    showHeader: false,
    locked: true,
  },
};
