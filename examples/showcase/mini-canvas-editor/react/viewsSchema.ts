import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import fileCodeIcon from '../../../common/icons/file-code.svg?raw';
import rotateCcwIcon from '../../../common/icons/rotate-ccw.svg?raw';
import slidersIcon from '../../../common/icons/sliders.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import { resetSceneTransform, saveSceneData } from '../sceneState';
import CanvasStagePanel from './CanvasStagePanel';
import DataMonitorPanel from './DataMonitorPanel';
import HistoryPanel from './HistoryPanel';
import TransformInspectorPanel from './TransformInspectorPanel';

/**
 * [EN] Showcase 01 view registry — connects History (Undo/Redo), HiDPI Canvas Stage, Transform Inspector, and Data Monitor panels.
 * [KO] 쇼케이스 01 뷰 레지스트리 — History(Undo/Redo), HiDPI Canvas Stage, Transform Inspector, Data Monitor 패널을 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'history-panel',
    title: 'History',
    icon: rotateCcwIcon,
    closable: false,
    component: HistoryPanel,
  },
  {
    id: 'canvas-stage',
    title: 'Canvas Stage',
    icon: sparklesIcon,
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
        icon: rotateCcwIcon,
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
    icon: slidersIcon,
    closable: false,
    component: TransformInspectorPanel,
  },
  {
    id: 'data-monitor',
    title: 'Data Monitor',
    icon: fileCodeIcon,
    closable: false,
    component: DataMonitorPanel,
  },
];
