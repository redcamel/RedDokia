import type { RedDokiaLayoutPreset, RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Default coding workspace layout with a center editor/console column and a right debugger.
 * [KO] 중앙 에디터/콘솔 수직 분할 컬럼과 우측 디버거로 구성된 기본 코딩 워크스페이스 레이아웃입니다.
 */
export const step10LayoutSchema: RedDokiaLayoutSchema = {
  id: 'p10-coding-root',
  // [EN] Root horizontal split between main column (72%) and right debugger (28%)
  // [KO] 메인 컬럼(72%)과 우측 디버거(28%)의 루트 수평 분할
  type: 'row',
  children: [
    {
      id: 'p10-main-col',
      // [EN] Vertical split stacking the editor (68%) above the bottom console (32%)
      // [KO] 상단 에디터(68%)와 하단 콘솔(32%)의 수직 분할
      type: 'col',
      centerStage: true,
      weight: 72,
      children: [
        { id: 'p10-editor-group', centerStage: true, views: ['preset-editor'], weight: 68 },
        { id: 'p10-console-group', edgeSlot: 'bottom', views: ['preset-console'], weight: 32 },
      ],
    },
    {
      id: 'p10-debug-side',
      edgeSlot: 'right-top',
      views: ['preset-debugger'],
      weight: 28,
    },
  ],
};

// [EN] Debug triage preset layout placing a wide left debugger beside a 50:50 editor/console stack
// [KO] 좌측 와이드 디버거와 우측 50:50 에디터/콘솔 스택으로 구성된 디버그 전용 프리셋 레이아웃
const step10DebugPresetLayout: RedDokiaLayoutSchema = {
  id: 'p10-debug-root',
  type: 'row',
  children: [
    { id: 'p10-dbg-left', edgeSlot: 'left-top', views: ['preset-debugger'], weight: 38 },
    {
      id: 'p10-dbg-right',
      type: 'col',
      centerStage: true,
      weight: 62,
      children: [
        { id: 'p10-dbg-editor', centerStage: true, views: ['preset-editor'], weight: 50 },
        { id: 'p10-dbg-console', edgeSlot: 'bottom', views: ['preset-console'], weight: 50 },
      ],
    },
  ],
};

// [EN] Deep focus preset layout collapsing peripheral tool docks into EdgeBars
// [KO] 주변 도구 독을 모두 EdgeBar로 접어 에디터에 집중하는 포커스 모드 프리셋 레이아웃
const step10FocusPresetLayout: RedDokiaLayoutSchema = {
  id: 'p10-focus-root',
  type: 'row',
  children: [
    { id: 'p10-focus-center', centerStage: true, views: ['preset-editor'], weight: 100 },
    { id: 'p10-focus-console', edgeSlot: 'bottom', views: ['preset-console'], size: 180, collapsed: true },
    { id: 'p10-focus-debug', edgeSlot: 'right-top', views: ['preset-debugger'], size: 240, collapsed: true },
  ],
};

/**
 * [EN] Named layout presets selectable from the TopBar Layout menu or Command Palette (`Ctrl+K`).
 * [KO] 상단바(TopBar) 레이아웃 메뉴 또는 커맨드 팔레트(`Ctrl+K`)에서 즉시 전환 가능한 레이아웃 프리셋 목록입니다.
 */
export const step10Presets: RedDokiaLayoutPreset[] = [
  {
    id: 'preset-coding',
    label: 'Coding Workspace',
    description: 'Balanced editor, bottom console, and right debugger.',
    layout: step10LayoutSchema,
  },
  {
    id: 'preset-debug',
    label: 'Debug Triage (50/50 Stack)',
    description: 'Wide left debugger with equal editor/console split.',
    layout: step10DebugPresetLayout,
  },
  {
    id: 'preset-focus',
    label: 'Deep Focus Mode',
    description: 'Collapses peripheral tools for distraction-free editing.',
    layout: step10FocusPresetLayout,
  },
];
