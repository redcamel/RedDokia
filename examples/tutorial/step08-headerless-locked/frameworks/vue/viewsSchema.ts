import type { RedDokiaViewSchema } from 'reddokia';
import HlControlPanel from './HlControlPanel.vue';
import HlExtraTabPanel from './HlExtraTabPanel.vue';
import HlKioskTelemetryPanel from './HlKioskTelemetryPanel.vue';

/**
 * [EN] View registry mapping the control tab, draggable test tab, and non-closable kiosk telemetry view to Vue 3 SFCs (`.vue`).
 * [KO] 그룹 옵션 제어 탭, 드래그 테스트 탭, 키오스크 뷰를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step08ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'hl-control-view',
    title: 'GroupOptions.tsx',
    icon: 'Sliders',
    component: HlControlPanel,
  },
  {
    id: 'hl-extra-tab',
    title: 'DraggableTab.tsx',
    icon: 'Puzzle',
    component: HlExtraTabPanel,
  },
  {
    id: 'hl-kiosk-telemetry',
    title: 'KioskTelemetry',
    icon: 'Gauge',
    closable: false,
    component: HlKioskTelemetryPanel,
  },
];
