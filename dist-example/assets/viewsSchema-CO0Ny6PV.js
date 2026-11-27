var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import CanvasStagePanel from './CanvasStagePanel';
import DataMonitorPanel from './DataMonitorPanel';
import HistoryPanel from './HistoryPanel';
import TransformInspectorPanel from './TransformInspectorPanel';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'history-panel',
    title: 'History',
    icon: RedDokiaIcons.RotateCcw,
    closable: false,
    component: HistoryPanel,
  },
  {
    id: 'canvas-stage',
    title: 'Canvas Stage',
    icon: RedDokiaIcons.Sparkles,
    closable: false,
    component: CanvasStagePanel,
  },
  {
    id: 'transform-inspector',
    title: 'Transform Inspector',
    icon: RedDokiaIcons.Sliders,
    closable: false,
    component: TransformInspectorPanel,
  },
  {
    id: 'data-monitor',
    title: 'Live Data',
    icon: RedDokiaIcons.FileCode,
    closable: false,
    component: DataMonitorPanel,
  },
];
`;export{e as default};