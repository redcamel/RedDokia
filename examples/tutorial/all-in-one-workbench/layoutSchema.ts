import {
  RedDokiaIcons,
  type RedDokiaZoneLayoutShorthand,
} from 'reddokia';

/**
 * [EN] Shared All-in-One Workbench layout schema used identically across React, Vue, Svelte, and Vanilla.
 * Combines TopBar, StatusBar, Left/Right EdgeBars, protected document contents, and a bottom Console split.
 * [KO] React · Vue · Svelte · Vanilla 4종에서 100% 동일하게 공유하는 올인원 실무 워크벤치 레이아웃 스키마입니다.
 * TopBar, StatusBar, 좌/우 EdgeBar, 본문 문서 영역, 하단 콘솔 분할을 한 화면에 통합합니다.
 */
export const layoutSchema: RedDokiaZoneLayoutShorthand = {
  topBar: {
    logoText: 'RD',
    title: 'RedDokia Studio',
    menus: [
      {
        label: 'File',
        items: [
          {
            label: 'New Scratchpad Tab',
            icon: RedDokiaIcons.FileText,
            action: (ctrl) => {
              const id = `scratch-${Date.now() % 10000}`;
              ctrl.openView(id, {
                templateId: 'editor-app',
                targetGroupId: 'contents',
                title: `${id}.ts`,
                params: { filename: `${id}.ts`, code: '// New scratchpad\n' },
              });
            },
          },
          {
            label: 'Close Saved Tabs',
            dividerBefore: true,
            action: (ctrl) => ctrl.closeSavedViews('contents'),
          },
        ],
      },
      {
        label: 'View',
        items: [
          {
            label: 'Toggle Explorer (Left)',
            action: (ctrl) => ctrl.toggleSidePanel('left'),
          },
          {
            label: 'Toggle Inspector (Right)',
            action: (ctrl) => ctrl.toggleSidePanel('right'),
          },
          {
            label: 'Zen Maximize Active Group',
            dividerBefore: true,
            action: (ctrl) => ctrl.toggleMaximizeGroup(),
          },
        ],
      },
      {
        label: 'Layout',
        items: [
          {
            label: 'Theme: Dark',
            action: (ctrl) => ctrl.setTheme('dark'),
          },
          {
            label: 'Theme: Light',
            action: (ctrl) => ctrl.setTheme('light'),
          },
          {
            label: 'Focus Mode (Hide Sidebars)',
            dividerBefore: true,
            action: (ctrl) => ctrl.setLayout(focusLayoutSchema),
          },
          {
            label: 'Reset Workbench',
            action: (ctrl) => ctrl.resetLayout(),
          },
        ],
      },
    ],
  },
  statusBar: {},
  leftTopEdgeBar: {
    children: ['explorer'],
    size: 230,
    minSize: 180,
    maxSize: 360,
  },
  contents: ['editor-app', 'preview'],
  bottomLeftEdgeBar: {
    children: ['console'],
    size: 130,
    minSize: 96,
    maxSize: 320,
  },
  rightTopEdgeBar: {
    children: ['inspector'],
    size: 250,
    minSize: 190,
    maxSize: 380,
  },
};

/**
 * [EN] Minimal focus layout preset toggled from the TopBar `Layout` menu.
 * [KO] 상단 `Layout` 메뉴에서 전환할 수 있는 집중 모드 레이아웃 프리셋입니다.
 */
const focusLayoutSchema: RedDokiaZoneLayoutShorthand = {
  topBar: layoutSchema.topBar,
  statusBar: {},
  contents: ['editor-app', 'preview'],
};
