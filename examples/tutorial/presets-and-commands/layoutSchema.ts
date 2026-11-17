import type { RedDokiaLayoutPreset, RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Default coding workspace layout using `{ contents, bottomLeftEdgeBar, rightTopEdgeBar }`.
 * [KO] `{ contents, bottomLeftEdgeBar, rightTopEdgeBar }` 선언으로 구성한 기본 코딩 워크스페이스 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Main code editor
  // [KO] 중앙 코드 에디터
  contents: ['editor'],

  // [EN] Bottom console output
  // [KO] 하단 콘솔 출력창
  bottomLeftEdgeBar: ['console'],

  // [EN] Right debugger sidebar
  // [KO] 우측 디버거 사이드바
  rightTopEdgeBar: ['debugger'],

  // [EN] Bottom status bar
  // [KO] 하단 상태바
  statusBar: true,
};

// [EN] Debug triage preset placing the debugger on the left with a 50:50 editor/console stack
// [KO] 디버거를 좌측에 넓게 배치하고 에디터와 콘솔을 상하 50:50으로 나눈 디버그 프리셋
const debugPresetLayout: RedDokiaLayoutSchema = {
  leftTopEdgeBar: { children: ['debugger'], size: 380 },
  contents: { children: ['editor'], size: 500 },
  bottomLeftEdgeBar: { children: ['console'], size: 500 },
};

// [EN] Deep focus preset collapsing peripheral panels into EdgeBars
// [KO] 주변 도구 패널을 모두 접어(`collapsed: true`) 중앙 에디터에 집중하는 포커스 프리셋
const focusPresetLayout: RedDokiaLayoutSchema = {
  contents: ['editor'],
  rightTopEdgeBar: { children: ['debugger'], size: 240, collapsed: true },
  bottomLeftEdgeBar: { children: ['console'], size: 180, collapsed: true },
};

/**
 * [EN] Named layout presets selectable via `controller.applyPreset()` or the Command Palette (`Ctrl+K`).
 * [KO] `controller.applyPreset()` 또는 커맨드 팔레트(`Ctrl+K`)에서 즉시 전환 가능한 레이아웃 프리셋 목록입니다.
 */
export const presets: RedDokiaLayoutPreset[] = [
  {
    id: 'preset-coding',
    label: 'Coding Workspace',
    description: 'Balanced editor, bottom console, and right debugger.',
    layout: layoutSchema,
  },
  {
    id: 'preset-debug',
    label: 'Debug Triage (50/50 Stack)',
    description: 'Wide left debugger with equal editor/console split.',
    layout: debugPresetLayout,
  },
  {
    id: 'preset-focus',
    label: 'Deep Focus Mode',
    description: 'Collapses peripheral tools for distraction-free editing.',
    layout: focusPresetLayout,
  },
];
