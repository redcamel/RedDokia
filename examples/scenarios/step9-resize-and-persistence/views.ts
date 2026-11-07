import type { RedDokiaViewSpec } from 'reddokia';
import { PersistenceAndResizeGuideView } from './views/PersistenceAndResizeGuideView';
import { JsonSnapshotInspectorView } from './views/JsonSnapshotInspectorView';

export const STEP9_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'persistence-guide',
    title: '1. 120fps 리사이즈 & storageVersion 가이드',
    icon: 'Activity',
    badge: 'STEP 9',
    closable: false,
    component: PersistenceAndResizeGuideView
  },
  {
    id: 'json-inspector',
    title: '2. 레이아웃 JSON 직렬화 & 복원',
    icon: 'FileCode',
    badge: 'JSON',
    closable: false,
    component: JsonSnapshotInspectorView
  }
];
