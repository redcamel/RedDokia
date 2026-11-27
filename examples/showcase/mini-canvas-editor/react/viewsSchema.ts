import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import { resetSceneTransform, saveSceneData } from '../sceneState';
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
    tabContextMenu: [
      {
        id: 'save-scene',
        label: 'Save Scene',
        icon: RedDokiaIcons.CheckCircle2,
        action: () => {
          saveSceneData();
        },
      },
      {
        id: 'reset-transform',
        label: 'Reset Transform',
        icon: RedDokiaIcons.RotateCcw,
        action: () => {
          resetSceneTransform();
        },
      },
    ],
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
    title: 'Data Monitor',
    icon: RedDokiaIcons.FileCode,
    closable: false,
    component: DataMonitorPanel,
  },
];
