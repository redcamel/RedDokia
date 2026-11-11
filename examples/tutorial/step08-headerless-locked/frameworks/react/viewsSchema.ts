import type { RedDokiaViewSchema } from 'reddokia';
import HlControlPanel from './HlControlPanel';
import HlExtraTabPanel from './HlExtraTabPanel';
import HlKioskTelemetryPanel from './HlKioskTelemetryPanel';

/**
 * [EN] View registry mapping the control tab, draggable test tab, and non-closable kiosk telemetry view to React components.
 * [KO] 그룹 옵션 제어 탭, 드래그 테스트 탭, 닫기 방지(`closable: false`) 키오스크 뷰를 React 컴포넌트와 매핑하는 뷰 레지스트리입니다.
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
