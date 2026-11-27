var e=`import {
  RedDokiaIcons,
  type RedDokiaLayoutSchema,
  type RedDokiaTopBarMenu,
} from 'reddokia';
import StatusBarRight from './StatusBarRight';
import TopBarRight from './TopBarRight';

/**
 * [EN] Declarative top-bar menu tree (\`File\`, \`Edit\`, \`View\`) with a cascading submenu.
 * [KO] 상단바에 표시할 선언형 메뉴바 데이터(\`File\`, \`Edit\`, \`View\`)입니다.
 */
const topBarMenus: RedDokiaTopBarMenu[] = [
  {
    label: 'File',
    items: [
      {
        label: 'Open View',
        items: [
          {
            label: 'Editor',
            icon: RedDokiaIcons.Code2,
            action: (ctrl) => ctrl.openView('editor'),
          },
          {
            label: 'Workspace',
            icon: RedDokiaIcons.FolderTree,
            action: (ctrl) => ctrl.openView('workspace'),
          },
        ],
      },
      {
        label: 'Reset Layout',
        icon: RedDokiaIcons.RotateCcw,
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
        action: (ctrl) => ctrl.toggleSidePanel('left'),
      },
      {
        label: 'Switch Theme (Dark / Light)',
        icon: RedDokiaIcons.Palette,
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
  topBar: {
    logoText: 'RD',
    title: 'RedDokia Studio',
    menus: topBarMenus,
    renderRight: TopBarRight,
  },
  leftTopEdgeBar: {
    children: ['workspace'],
    size: 220,
  },
  contents: ['editor'],
  statusBar: {
    renderRight: StatusBarRight,
  },
};
`;export{e as default};