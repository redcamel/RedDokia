import { RedDokiaIcons,
  type RedDokiaLayoutSchema,
  type RedDokiaTopBarMenu,
} from 'reddokia';
import fileCodeIcon from '../../common/icons/file-code.svg?raw';
import folderTreeIcon from '../../common/icons/folder-tree.svg?raw';
import paletteIcon from '../../common/icons/palette.svg?raw';
import rotateCcwIcon from '../../common/icons/rotate-ccw.svg?raw';
import slidersIcon from '../../common/icons/sliders.svg?raw';
import { exportSceneJsonFile,
  loadSceneData,
  openImportSceneJsonDialog,
  redoScene,
  resetSceneTransform,
  saveSceneData,
  undoScene,
} from './sceneState';

const topBarMenus: RedDokiaTopBarMenu[] = [
  {
    label: 'File',
    items: [
      {
        label: 'Save (Browser Storage)',
        icon: RedDokiaIcons.CheckCircle2,
        action: () => {
          saveSceneData();
        },
      },
      {
        label: 'Restore Saved',
        icon: rotateCcwIcon,
        action: () => {
          loadSceneData();
        },
      },
      {
        label: 'Export .json',
        icon: fileCodeIcon,
        dividerBefore: true,
        action: () => {
          exportSceneJsonFile();
        },
      },
      {
        label: 'Import .json',
        icon: folderTreeIcon,
        action: () => {
          openImportSceneJsonDialog();
        },
      },
    ],
  },
  {
    label: 'Edit',
    items: [
      {
        label: 'Undo',
        icon: rotateCcwIcon,
        action: () => {
          undoScene();
        },
      },
      {
        label: 'Redo',
        icon: RedDokiaIcons.ArrowRightToLine,
        action: () => {
          redoScene();
        },
      },
      {
        label: 'Reset Transform',
        icon: RedDokiaIcons.Trash2,
        dividerBefore: true,
        action: () => {
          resetSceneTransform();
        },
      },
    ],
  },
  {
    label: 'View',
    items: [
      {
        label: 'Toggle History Panel',
        icon: RedDokiaIcons.Layers,
        action: (ctrl) => ctrl.toggleEdgeBar('left'),
      },
      {
        label: 'Toggle Right Panels',
        icon: slidersIcon,
        action: (ctrl) => ctrl.toggleEdgeBar('right'),
      },
      {
        label: 'Reset Layout',
        icon: RedDokiaIcons.Layout,
        dividerBefore: true,
        action: (ctrl) => ctrl.resetLayout(),
      },
      {
        label: 'Switch Theme (Dark / Light)',
        icon: paletteIcon,
        action: (ctrl) =>
          ctrl.setTheme(
            ctrl.getLayoutState().themeId === 'dark' ? 'light' : 'dark'
          ),
      },
    ],
  },
];

/**
 * [EN] Classic 3-column mini editor layout with a desktop `topBar`, left `History`, center `Canvas Stage`, right-top `Transform Inspector`, and right-bottom `Live Data`.
 * [KO] 상단 메뉴바(`topBar`), 좌측 `History`, 중앙 `Canvas Stage`, 우측 상단 `Transform Inspector`, 우측 하단 `Live Data`로 구성된 미니 그래픽 에디터 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  topBar: {
    logoText: 'CE',
    title: 'Mini Canvas Editor',
    menus: topBarMenus,
  },
  leftTopEdgeBar: {
    children: ['history-panel'],
    size: 240,
    minSize: 200,
  },
  contents: ['canvas-stage'],
  rightTopEdgeBar: {
    children: ['transform-inspector'],
    size: 300,
    minSize: 250,
  },
  rightBottomEdgeBar: {
    children: ['data-monitor'],
    size: 290,
    minSize: 220,
  },
};
