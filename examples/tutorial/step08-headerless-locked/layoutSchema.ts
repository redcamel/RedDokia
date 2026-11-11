import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2-column layout pairing a standard interactive tab group ('hl-interactive-group') with a headerless & locked kiosk group ('hl-kiosk-group').
 * [KO] 일반 대화형 탭 그룹('hl-interactive-group')과 36px 탭 바를 숨기고 외부 드롭을 차단한 키오스크 그룹('hl-kiosk-group')을 나란히 배치한 스키마입니다.
 */
export const step08LayoutSchema: RedDokiaLayoutSchema = {
  id: 'hl-root',
  type: 'row',
  children: [
    {
      id: 'hl-interactive-group',
      // [EN] Normal group with visible tab header and draggable tabs
      // [KO] 탭 헤더가 표시되고 자유로운 탭 드래그가 가능한 일반 그룹
      views: ['hl-control-view', 'hl-extra-tab'],
      weight: 50,
    },
    {
      id: 'hl-kiosk-group',
      views: ['hl-kiosk-telemetry'],
      weight: 50,
      // [EN] Hide the 36px tab bar (`showHeader: false`) and block external tab drops/splits (`locked: true`)
      // [KO] 36px 탭 헤더 바를 숨기고(`showHeader: false`) 외부 탭 드롭 병합·분할을 차단(`locked: true`)
      showHeader: false,
      locked: true,
    },
  ],
};
