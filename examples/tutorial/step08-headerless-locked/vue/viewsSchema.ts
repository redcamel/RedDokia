import type { RedDokiaViewSchema } from 'reddokia';
import ControlPanel from './ControlPanel.vue';
import ExtraTabPanel from './ExtraTabPanel.vue';
import KioskTelemetryPanel from './KioskTelemetryPanel.vue';

/**
 * [EN] View registry mapping the control tab, draggable test tab, and non-closable kiosk telemetry view to Vue 3 SFCs (`.vue`).
 * [KO] 그룹 옵션 제어 탭, 드래그 테스트 탭, 키오스크 뷰를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step08ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'control',
    title: 'GroupOptions.tsx',
    icon: 'Sliders',
    component: ControlPanel,
  },
  {
    id: 'extra-tab',
    title: 'DraggableTab.tsx',
    icon: 'Puzzle',
    component: ExtraTabPanel,
  },
  {
    id: 'kiosk-telemetry',
    title: 'KioskTelemetry',
    icon: 'Gauge',
    closable: false,
    component: KioskTelemetryPanel,
  },
];
