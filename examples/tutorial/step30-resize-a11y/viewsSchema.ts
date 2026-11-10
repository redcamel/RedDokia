import type { RedDokiaViewSchema } from 'reddokia/react';
import { RszA11yBottomPanel, RszA11yTopPanel, RszStreamMonitorPanel } from './panels';

export const step30ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'rsz-stream-monitor',
    title: '120fps Resize Stream',
    badge: '0-GC',
    closable: false,
    component: RszStreamMonitorPanel
  },
  {
    id: 'rsz-a11y-top',
    title: 'WAI-ARIA Sash Guide',
    component: RszA11yTopPanel
  },
  {
    id: 'rsz-a11y-bottom',
    title: 'Equalize & Corner Sash',
    component: RszA11yBottomPanel
  }
];
