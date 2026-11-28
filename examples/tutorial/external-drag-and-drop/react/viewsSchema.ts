import { type RedDokiaViewSchema } from 'reddokia';
import boxIcon from '../../../common/icons/box.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import DropGuidePanel from './DropGuidePanel';
import DroppedWidgetPanel from './DroppedWidgetPanel';

/**
 * [EN] View registry containing the clonable `dropped-widget` template and the `drop-guide` sidebar.
 * [KO] 드롭 시 복제되는 `dropped-widget` 템플릿과 우측 `drop-guide` 안내 패널 레지스트리입니다.
 */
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
