import type { RedDokiaViewSchema } from 'reddokia/react';
import { HlControlPanel, HlExtraTabPanel, HlKioskTelemetryPanel } from './panels';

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
