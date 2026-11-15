import type { RedDokiaViewSchema } from 'reddokia';
import ControlPanel from './ControlPanel.svelte';
import ExtraTabPanel from './ExtraTabPanel.svelte';
import KioskTelemetryPanel from './KioskTelemetryPanel.svelte';

/**
 * [EN] View registry mapping the control tab, draggable test tab, and non-closable kiosk telemetry view to Svelte 5 components (`.svelte`).
 * [KO] 그룹 옵션 제어 탭, 드래그 테스트 탭, 키오스크 뷰를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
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
