import type { RedDokiaViewSpec } from 'reddokia';
import { SchemaGuideView } from './views/SchemaGuideView';
import { LiveCanvasView } from './views/LiveCanvasView';

export const STEP1_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'schema-guide',
    title: '1. 최소 스키마 정의법 (Schema)',
    icon: 'Code2',
    badge: 'STEP 1',
    closable: false,
    component: SchemaGuideView
  },
  {
    id: 'live-canvas',
    title: '2. 실시간 리사이즈 뷰포트',
    icon: 'Frame',
    badge: '120FPS',
    closable: false,
    component: LiveCanvasView
  }
];
