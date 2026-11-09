import { Activity } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  ResizeSnapshotGuidePanel,
  ResizeTelemetryViewPanel
} from './panels';

export const step22ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'resize-snapshot-guide',
    title: '120fps Resize · A11y · Snapshot JSON',
    icon: Activity,
    closable: false,
    component: ResizeSnapshotGuidePanel
  },
  {
    id: 'resize-telemetry-view',
    title: '120fps onViewResize Probe',
    icon: Activity,
    badge: '120FPS',
    component: ResizeTelemetryViewPanel
  }
];
