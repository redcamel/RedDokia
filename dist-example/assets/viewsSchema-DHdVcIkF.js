var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import DropGuidePanel from './DropGuidePanel.svelte';
import DroppedWidgetPanel from './DroppedWidgetPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dropped-widget',
    templateId: 'dropped-widget',
    title: 'Canvas Widget #1',
    icon: RedDokiaIcons.Box,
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
    icon: RedDokiaIcons.Sparkles,
    closable: false,
    component: DropGuidePanel,
  },
];
`;export{e as default};