import {
  RedDokiaIcons,
  type RedDokiaLayoutSchema,
  type RedDokiaTopBarMenu,
} from 'reddokia';
import StatusBarRight from './StatusBarRight.svelte';
import TopBarRight from './TopBarRight.svelte';

/**
 * [EN] Declarative top-bar menu tree (`파일(F)`, `편집(E)`, `보기(V)`) with cascading submenus.
 * [KO] 상단바에 표시할 선언형 메뉴바 데이터(`파일(F)`, `편집(E)`, `보기(V)`) 상수입니다.
 */
const topBarMenus: RedDokiaTopBarMenu[] = [
  {
    label: '파일(F)',
    items: [
      {
        label: '새로 만들기(N)',
        items: [
          {
            label: 'Editor 탭 열기',
            icon: RedDokiaIcons.Code2,
            action: (ctrl) => ctrl.openView('editor'),
          },
          {
            label: 'Workspace 탭 열기',
            icon: RedDokiaIcons.FolderTree,
            action: (ctrl) => ctrl.openView('workspace'),
          },
        ],
      },
      {
        label: '열기(O)...',
        icon: RedDokiaIcons.FolderTree,
        shortcut: 'Ctrl+O',
        action: (ctrl) => ctrl.openView('workspace'),
      },
      {
        label: '레이아웃 초기화(R)',
        icon: RedDokiaIcons.RotateCcw,
        dividerBefore: true,
        action: (ctrl) => ctrl.resetLayout(),
      },
    ],
  },
  {
    label: '편집(E)',
    items: [
      {
        label: '실행 취소(U)',
        icon: RedDokiaIcons.Undo2,
        shortcut: 'Alt+Z',
        action: (ctrl) => ctrl.undoLayout(),
      },
      {
        label: '다시 실행(R)',
        icon: RedDokiaIcons.Redo2,
        shortcut: 'Alt+Shift+Z',
        action: (ctrl) => ctrl.redoLayout(),
      },
    ],
  },
  {
    label: '보기(V)',
    items: [
      {
        label: '좌측 사이드바 토글',
        shortcut: 'Ctrl+B',
        action: (ctrl) => ctrl.toggleSidePanel('left'),
      },
      {
        label: '테마 전환 (Dark / Light)',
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

/**
 * [EN] Declarative workbench layout configuring `topBar` (`logoText`, `title`, `menus`, `renderRight`), `leftTopEdgeBar`, `contents`, and `statusBar` (`renderRight`).
 * [KO] `topBar`(`logoText`, `title`, `menus`, `renderRight`), `leftTopEdgeBar`, `contents`, `statusBar`(`renderRight`)를 한눈에 보이게 선언한 레이아웃 스키마입니다.
 */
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
