/**
 * [EN] Connects external DOM items via `controller.startExternalDrag()` and OS/HTML5 drops via `onExternalNativeDrop`.
 * [KO] 외부 DOM 요소는 `controller.startExternalDrag()`, OS/HTML5 파일 드롭은 `onExternalNativeDrop`으로 도킹합니다.
 */
import { type RedDokiaViewSchema } from 'reddokia';
import boxIcon from '../../../common/icons/box.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import DropGuidePanel from './DropGuidePanel.svelte';
import DroppedWidgetPanel from './DroppedWidgetPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dropped-widget',
    templateId: 'dropped-widget',
    title: 'Canvas Widget #1',
    icon: boxIcon,
    params: {
      source: 'Initial Workspace',
      kind: 'Chart',
      label: 'RealtimeMetrics',
      sizeKb: 128,
    },
    component: DroppedWidgetPanel,
  },
  {
    id: 'drop-guide',
    title: 'Drop Guide',
    icon: sparklesIcon,
    closable: false,
    component: DropGuidePanel,
  },
];
