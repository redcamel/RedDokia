/**
 * [EN] Configures `layout.topBar` (menus + `left`/`right` slots) and `layout.statusBar` (`left`/`right` slots).
 * [KO] `layout.topBar`(메뉴 + `left`/`right` 슬롯)와 `layout.statusBar`(`left`/`right` 슬롯)를 선언적으로 구성합니다.
 */
import { RedDokiaIcons,
  type RedDokiaLayoutSchema,
  type RedDokiaTopBarMenu,
} from 'reddokia';
import code2Icon from '../../../common/icons/code-2.svg?raw';
import folderTreeIcon from '../../../common/icons/folder-tree.svg?raw';
import paletteIcon from '../../../common/icons/palette.svg?raw';
import rotateCcwIcon from '../../../common/icons/rotate-ccw.svg?raw';
import StatusBarRight from './StatusBarRight.svelte';
import TopBarRight from './TopBarRight.svelte';

const topBarMenus: RedDokiaTopBarMenu[] = [
  {
    label: 'File',
    items: [
      {
        label: 'Open View',
        items: [
          {
            label: 'Editor',
            icon: code2Icon,
            action: (ctrl) => ctrl.openView('editor'),
          },
          {
            label: 'Workspace',
            icon: folderTreeIcon,
            action: (ctrl) => ctrl.openView('workspace'),
          },
        ],
      },
      {
        label: 'Reset Layout',
        icon: rotateCcwIcon,
        dividerBefore: true,
        action: (ctrl) => ctrl.resetLayout(),
      },
    ],
  },
  {
    label: 'Edit',
    items: [
      {
        label: 'Split Right',
        icon: RedDokiaIcons.Columns,
        action: (ctrl) => ctrl.splitGroup(undefined, 'horizontal'),
      },
      {
        label: 'Toggle Maximize',
        icon: RedDokiaIcons.Maximize2,
        action: (ctrl) => ctrl.toggleMaximizeGroup(),
      },
    ],
  },
  {
    label: 'View',
    items: [
      {
        label: 'Toggle Left Sidebar',
        shortcut: 'Ctrl+B',
        action: (ctrl) => ctrl.toggleEdgeBar('left'),
      },
      {
        label: 'Switch Theme (Dark / Light)',
        icon: paletteIcon,
        dividerBefore: true,
        action: (ctrl) =>
          ctrl.setTheme(
            ctrl.getLayoutState().themeId === 'dark' ? 'light' : 'dark'
          ),
      },
    ],
  },
];

export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Declarative TopBar with desktop menus and custom `right` slot
  // [KO] 선언형 상단 메뉴바와 우측 커스텀 슬롯(`right`) 구성
  topBar: {
    logoText: 'RD',
    title: 'RedDokia Studio',
    menus: topBarMenus,
    right: TopBarRight,
  },
  leftTopEdgeBar: {
    children: ['workspace'],
    size: 220,
  },
  contents: ['editor'],
  // [EN] Bottom StatusBar with custom `right` slot
  // [KO] 하단 상태 표시줄 및 우측 커스텀 슬롯(`right`) 구성
  statusBar: {
    right: StatusBarRight,
  },
};
