import React from 'react';
import type { RedDokiaProps } from 'reddokia/react';
import type {
  PlaygroundFramework,
  StepSourceFiles,
} from './components/CodeInspectorDrawer';
import type { LocalizedText } from './components/TutorialGuideBanner';
import { createStandardStepStageHost } from './stageHosts/StandardStepStageHost';

const rawModules = import.meta.glob<string>(
  [
    '../tutorial/**/layoutSchema.ts',
    '../tutorial/**/{react,vue,svelte,vanilla}/*',
  ],
  { query: '?raw', import: 'default' }
);

const STANDARD_STEP_STATIC_PROPS: Record<string, Partial<RedDokiaProps>> = {
  'persistence-and-history': {
    storageKey: 'reddokia-tutorial-persistence',
    storageVersion: 'v1',
  },
  'responsive-and-resize': {
    responsiveCollapse: {
      rightCollapseWidth: 920,
      leftCollapseWidth: 680,
    },
  },
};

export type TrackId = 'track1' | 'track2' | 'track3' | 'track4' | 'showcase';

export type ExampleCategory = 'tutorial' | 'showcase';

export interface CurriculumStepItem {
  id: string;
  category: ExampleCategory;
  folderPath: string;
  trackId: TrackId;
  stepBadge: string;
  shortTitle: string;
  title: LocalizedText;
  summary: LocalizedText;
  apiTags: string[];
  keywords: string[];
  supportedFrameworks?: PlaygroundFramework[];
  Component: React.LazyExoticComponent<
    React.ComponentType<
      Partial<RedDokiaProps> & { framework?: PlaygroundFramework }
    >
  >;
  loadFiles: (framework?: PlaygroundFramework) => Promise<StepSourceFiles>;
}

type CurriculumStepDefinition = Omit<
  CurriculumStepItem,
  'Component' | 'loadFiles'
>;

export interface CurriculumTrackMeta {
  id: TrackId;
  category: ExampleCategory;
  title: LocalizedText;
}

const lazyComponentCache = new Map<
  string,
  React.LazyExoticComponent<
    React.ComponentType<
      Partial<RedDokiaProps> & { framework?: PlaygroundFramework }
    >
  >
>();
const sourceFilesCache = new Map<string, StepSourceFiles>();

function getLazyComponent(folderPath: string) {
  let comp = lazyComponentCache.get(folderPath);
  if (!comp) {
    const stepDirName = folderPath.replace(/^examples\/tutorial\//, '');
    comp = React.lazy(async () => ({
      default: createStandardStepStageHost(
        stepDirName,
        STANDARD_STEP_STATIC_PROPS[stepDirName]
      ),
    }));
    lazyComponentCache.set(folderPath, comp);
  }
  return comp;
}

async function loadRaw(relPath: string): Promise<string> {
  const loader = rawModules[relPath];
  if (!loader) return '';
  return loader();
}

const FW_INDEX_FILES: Record<PlaygroundFramework, string> = {
  react: 'index.tsx',
  vue: 'App.vue',
  svelte: 'App.svelte',
  vanilla: 'index.ts',
};

async function loadStepSourceFiles(
  def: CurriculumStepDefinition,
  framework: PlaygroundFramework = 'react'
): Promise<StepSourceFiles> {
  const cacheKey = `${def.folderPath}::${framework}`;
  const cached = sourceFilesCache.get(cacheKey);
  if (cached) return cached;

  const prefix = def.folderPath.replace(/^examples\//, '../');
  const fwPrefix = `${prefix}/${framework}`;
  const indexFile = FW_INDEX_FILES[framework];

  const panelKeys = Object.keys(rawModules).filter((key) => {
    if (!key.startsWith(`${fwPrefix}/`)) return false;
    const fileName = key.slice(fwPrefix.length + 1);
    if (fileName.includes('/')) return false;
    return (
      fileName !== 'viewsSchema.ts' &&
      fileName !== 'layoutSchema.ts' &&
      fileName !== indexFile
    );
  });

  const [fwLayoutRaw, rootLayoutRaw, viewsSchemaTs, indexRaw, ...panelRaws] =
    await Promise.all([
      loadRaw(`${fwPrefix}/layoutSchema.ts`),
      loadRaw(`${prefix}/layoutSchema.ts`),
      loadRaw(`${fwPrefix}/viewsSchema.ts`),
      loadRaw(`${fwPrefix}/${indexFile}`),
      ...panelKeys.map((k) => loadRaw(k)),
    ]);
  const layoutSchemaTs = fwLayoutRaw || rootLayoutRaw;

  const extraEntries = panelKeys.map((key, idx) => {
    const fileName = key.slice(fwPrefix.length + 1);
    const baseId = fileName.replace(/\.[^.]+$/, '');
    const viewIdx = viewsSchemaTs.lastIndexOf(baseId);
    const layoutIdx = layoutSchemaTs.lastIndexOf(baseId);
    const orderIdx =
      viewIdx >= 0
        ? viewIdx
        : layoutIdx >= 0
          ? 500000 + layoutIdx
          : 999999 + idx;
    return {
      label: fileName,
      code: (panelRaws[idx] || '').replace(/\.\.\/\.\.\//g, '../'),
      orderIdx,
    };
  });
  extraEntries.sort((a, b) => a.orderIdx - b.orderIdx);

  const resolvedFw: StepSourceFiles = {
    layoutSchemaTs,
    viewsSchemaTs,
    extraFiles: extraEntries.map(({ label, code }) => ({ label, code })),
    indexTsx: indexRaw.replace(/\.\.\//g, './'),
  };
  sourceFilesCache.set(cacheKey, resolvedFw);
  return resolvedFw;
}

function defineCurriculumStep(
  def: CurriculumStepDefinition,
  index: number
): CurriculumStepItem {
  return {
    ...def,
    stepBadge: `STEP ${String(index + 1).padStart(2, '0')}`,
    Component: getLazyComponent(def.folderPath),
    loadFiles: (framework?: PlaygroundFramework) =>
      loadStepSourceFiles(def, framework),
  };
}

export const CURRICULUM_TRACKS: CurriculumTrackMeta[] = [
  {
    id: 'track1',
    category: 'tutorial',
    title: {
      ko: '🌱 Track 1 · 코어 레이아웃 & 크기 제약',
      en: '🌱 Track 1 · Core Layout & Size Constraints',
    },
  },
  {
    id: 'track2',
    category: 'tutorial',
    title: {
      ko: '🛠️ Track 2 · 워크벤치 쉘 · 사이드바 & 프리셋',
      en: '🛠️ Track 2 · Workbench Shell, Sidebars & Presets',
    },
  },
  {
    id: 'track3',
    category: 'tutorial',
    title: {
      ko: '📑 Track 3 · 탭 라이프사이클 · 닫기 보호 & 커스텀 UI',
      en: '📑 Track 3 · Tab Lifecycle, Close Guard & Custom Chrome',
    },
  },
  {
    id: 'track4',
    category: 'tutorial',
    title: {
      ko: '🚀 Track 4 · 외부 제어 · 멀티 윈도우 & 레이아웃 영속화',
      en: '🚀 Track 4 · External Control, Multi-Window & Persistence',
    },
  },
  {
    id: 'showcase',
    category: 'showcase',
    title: {
      ko: '실전 워크스페이스 쇼케이스',
      en: 'Workspace Showcases',
    },
  },
];

const RAW_CURRICULUM_STEPS: CurriculumStepDefinition[] = [
  // ============================================================================
  // Track 1 · Core Layout & Size Constraints (Steps 01–05)
  // ============================================================================
  {
    id: 'quickstart',
    category: 'tutorial',
    folderPath: 'examples/tutorial/quickstart',
    trackId: 'track1',
    stepBadge: 'STEP 01',
    shortTitle: 'Hello World (Quickstart)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: 'Hello World — 첫 워크스페이스 띄우기',
      en: 'Hello World — Your First Workspace',
    },
    summary: {
      ko: "일반 컴포넌트 2개를 views 배열에 등록(title 생략 시 id 자동 변환: 'explorer' → 'Explorer')하고 contents: { children: [['explorer'], ['preview']] }로 나란히 배치합니다 (분할 없는 단일 그룹은 contents: ['explorer', 'preview'] 축약 가능).\n탭 헤더를 드래그해 위치를 바꾸거나 경계선을 움직여 크기를 조절해 보세요.",
      en: "Register 2 plain components in views (omitting title auto-formats id: 'explorer' → 'Explorer') and place them side by side via contents: { children: [['explorer'], ['preview']] } (or use contents: ['explorer', 'preview'] for a single unsplit group).\nDrag tab headers to rearrange or drag the divider to resize.",
    },
    apiTags: ['RedDokia', 'views', 'contents', 'children'],
    keywords: [
      'quickstart',
      'hello',
      'world',
      'install',
      'zero-config',
      '입문',
      '설치',
    ],
  },
  {
    id: 'multi-tab-groups',
    category: 'tutorial',
    folderPath: 'examples/tutorial/multi-tab-groups',
    trackId: 'track1',
    stepBadge: 'STEP 02',
    shortTitle: 'Multi-Tab Groups & Group Options',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '멀티 탭 그룹 & 그룹 객체 설정 — children 배열 · activeViewId · icon · closable',
      en: 'Multi-Tab Groups & Group Object Config — children Array, activeViewId, icon & closable',
    },
    summary: {
      ko: "contents 내부에서 배열 축약형(['editor-a', 'editor-b'])과 상세 그룹 객체({ children: ['console', 'problems'], activeViewId: 'problems' })로 멀티 탭 그룹을 구성합니다.\nactiveViewId로 초기 활성 탭을 지정하고, RedDokiaIcons 상수 및 closable: false로 탭 아이콘과 닫기 방지 옵션을 설정합니다.",
      en: "Stack multiple tabs in a group inside contents using array shorthand (['editor-a', 'editor-b']) or a group object ({ children: ['console', 'problems'], activeViewId: 'problems' }).\nSpecify the initial active tab via activeViewId, and configure built-in tab icons (RedDokiaIcons) and non-closable panels (closable: false).",
    },
    apiTags: [
      "['editor-a', 'editor-b']",
      '{ children, activeViewId }',
      'RedDokiaIcons',
      'closable: false',
    ],
    keywords: [
      'multi-tab',
      'tabs',
      'group',
      'active',
      'children',
      'icon',
      'closable',
      '멀티탭',
      '그룹',
      '아이콘',
    ],
  },
  {
    id: 'row-and-col-splits',
    category: 'tutorial',
    folderPath: 'examples/tutorial/row-and-col-splits',
    trackId: 'track1',
    stepBadge: 'STEP 03',
    shortTitle: 'Nested row & col Splits',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '다중 중첩 분할 — col(수직 분할) · row(수평 분할) 중첩과 50:50 균등 분할',
      en: 'Nested Splits — Combining col (Vertical) & row (Horizontal) Splits',
    },
    summary: {
      ko: "contents 내부에 { type: 'col', children: [...] }(수직 분할)과 { type: 'row', children: [...] }(수평 분할, 기본값이므로 생략 가능)을 중첩 선언해 다중 분할 그리드를 구성합니다.\n각 구분선을 드래그해 비율을 조절하거나, 구분선 더블클릭으로 50:50 균등 분할합니다.",
      en: "Nest { type: 'col', children: [...] } (vertical split) and { type: 'row', children: [...] } (horizontal split, default when type is omitted) inside contents to form a multi-split grid.\nDrag any divider to resize or double-click any divider to equalize 50:50.",
    },
    apiTags: ["type: 'col'", "type: 'row'", 'children', 'contents'],
    keywords: [
      'split',
      'row',
      'col',
      'grid',
      'equalize',
      'nested',
      '분할',
      '그리드',
      '균등',
    ],
  },
  {
    id: 'size-constraints',
    category: 'tutorial',
    folderPath: 'examples/tutorial/size-constraints',
    trackId: 'track1',
    stepBadge: 'STEP 04',
    shortTitle: 'Fixed Width, Min/Max & Snap',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '크기 제약 — 고정 폭(fixed) · 최소/최대 크기(minSize/maxSize) · 밀어서 접기(snap)',
      en: 'Size Constraints — Fixed Width, Min/Max Bounds & Snap Collapse',
    },
    summary: {
      ko: 'contents 내부의 각 분할 그룹에 크기 제약 옵션을 부여합니다.\nfixed: true로 창 리사이즈 시 픽셀 폭(220px)을 고정하고, minSize / maxSize로 드래그 범위를 제한하며, snap: true로 최소 폭 절반 이하로 밀면 자동으로 접히게 설정합니다.',
      en: 'Configure size constraints on split groups inside contents.\nLock pixel width (220px) on window resize via fixed: true, clamp drag resize bounds via minSize / maxSize, and snap shut when dragged past half of minSize via snap: true.',
    },
    apiTags: ['size', 'minSize / maxSize', 'fixed: true', 'snap: true'],
    keywords: [
      'minsize',
      'maxsize',
      'fixed',
      'snap',
      'constraint',
      '고정',
      '스냅',
      '제약',
    ],
  },
  {
    id: 'contents-and-kiosk',
    category: 'tutorial',
    folderPath: 'examples/tutorial/contents-and-kiosk',
    trackId: 'track1',
    stepBadge: 'STEP 05',
    shortTitle: 'Empty Contents & Locked Kiosk',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '그룹 보호 옵션 — 빈 작업 영역(renderEmptyContents) & 헤더리스 잠금 그룹(showHeader · locked)',
      en: 'Protected Groups — Empty Contents Screen (renderEmptyContents) & Headerless Locked Group',
    },
    summary: {
      ko: 'renderEmptyContents — contents 내부의 닫을 수 있는 모든 일반 탭(Scratchpad, Document A/B)을 닫아도 작업 영역은 사라지지 않고 커스텀 시작 화면을 표시합니다.\nshowHeader: false & locked: true — 탭 바를 숨기고 외부 탭 병합·분할 드롭을 차단하여 고정 프리뷰/캔버스 영역을 보호합니다.',
      en: 'renderEmptyContents — When all closable tabs in contents are closed, the workspace stays open and renders a custom welcome screen.\nshowHeader: false & locked: true — Hides the tab bar and blocks external tab drops/splits.',
    },
    apiTags: [
      'renderEmptyContents',
      'showHeader: false',
      'locked: true',
    ],
    keywords: [
      'contents',
      'empty',
      'welcome',
      'headerless',
      'showheader',
      'locked',
      'kiosk',
      '보호',
      '헤더리스',
      '잠금',
    ],
  },

  // ============================================================================
  // Track 2 · Workbench Shell, Sidebars & Presets (Steps 06–09)
  // ============================================================================
  {
    id: 'edgebar-sidebars',
    category: 'tutorial',
    folderPath: 'examples/tutorial/edgebar-sidebars',
    trackId: 'track2',
    stepBadge: 'STEP 06',
    shortTitle: 'EdgeBar Tool Sidebars',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외곽 툴 윈도우 바(EdgeBar) — leftTopEdgeBar · leftBottomEdgeBar · rightTopEdgeBar · bottomLeftEdgeBar',
      en: 'Peripheral Tool Window Bars (EdgeBar) — leftTopEdgeBar, leftBottomEdgeBar, rightTopEdgeBar & bottomLeftEdgeBar',
    },
    summary: {
      ko: "leftTopEdgeBar / leftBottomEdgeBar / rightTopEdgeBar / bottomLeftEdgeBar — 좌·우·하단 외곽 아이콘 레일(EdgeBar)에 고정할 툴 윈도우 목록을 선언하며, collapsed: true로 초기에는 레일로 접어둔 채 시작할 수 있습니다.\n우측 레일의 Inspector 아이콘을 클릭해 접혀 있던 사이드바를 펼치거나, 레일 아이콘을 드래그해 슬롯 위치를 재배치해 보세요.",
      en: "leftTopEdgeBar / leftBottomEdgeBar / rightTopEdgeBar / bottomLeftEdgeBar — Pins tool windows to peripheral EdgeBar rails, with collapsed: true to start folded into the rail.\nClick the Inspector icon on the right rail to expand it, or drag rail icons across slots to reorganize.",
    },
    apiTags: [
      'leftTopEdgeBar',
      'leftBottomEdgeBar',
      'rightTopEdgeBar',
      'bottomLeftEdgeBar',
      'collapsed: true',
    ],
    keywords: [
      'edgebar',
      'edgeslot',
      'sidebar',
      'lefttopedgebar',
      'leftbottomedgebar',
      'righttopedgebar',
      'bottomleftedgebar',
      '사이드바',
      '엣지바',
    ],
  },
  {
    id: 'shell-bars',
    category: 'tutorial',
    folderPath: 'examples/tutorial/shell-bars',
    trackId: 'track2',
    stepBadge: 'STEP 07',
    shortTitle: 'TopBar, StatusBar & Custom Slots',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '상단바(TopBar) · 상태바(StatusBar) & 우측 커스텀 액션 슬롯',
      en: 'TopBar, StatusBar & Custom Right Action Slots',
    },
    summary: {
      ko: "layoutSchema의 topBar({ title, logoText, renderRight: TopBarRight })와 statusBar({ renderRight: StatusBarRight })로 상단바·상태바를 선언합니다.\nTopBarRight에는 테마 변경 버튼을, StatusBarRight에는 현재 활성화된 테마 텍스트를 개별 컴포넌트 파일로 분리해 연결합니다.",
      en: "Configure topBar ({ title, logoText, renderRight: TopBarRight }) and statusBar ({ renderRight: StatusBarRight }) declaratively in layoutSchema.\nConnects a theme switch button in TopBarRight and the active theme label in StatusBarRight as separate component files.",
    },
    apiTags: [
      'topBar',
      'statusBar',
      'renderRight',
      'TopBarRight / StatusBarRight',
    ],
    keywords: ['topbar', 'statusbar', 'shell', 'chrome', '상단바', '상태바'],
  },
  {
    id: 'slide-over-drawers',
    category: 'tutorial',
    folderPath: 'examples/tutorial/slide-over-drawers',
    trackId: 'track2',
    stepBadge: 'STEP 08',
    shortTitle: 'Slide-Over Overlay Drawers',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '오버레이 서랍(Slide-Over Drawer) — drawer: true & toggleEdgeSlotDrawer',
      en: 'Slide-Over Overlay Drawers — drawer: true & toggleEdgeSlotDrawer',
    },
    summary: {
      ko: 'drawer: true — 중앙 에디터 폭을 줄이지 않고 워크스페이스 위로 부드럽게 덮는 오버레이 서랍(Slide-Over Drawer)으로 동작합니다.\ntoggleEdgeSlot()으로 서랍을 열고 닫거나, toggleEdgeSlotDrawer()로 고정 그리드 도킹과 서랍 모드를 실시간 전환합니다.',
      en: 'drawer: true — Opens the tool window as a slide-over overlay drawer without shrinking the center editor width.\nUse toggleEdgeSlot() to open/close the drawer, or toggleEdgeSlotDrawer() to switch between Pinned Grid and Drawer modes at runtime.',
    },
    apiTags: [
      'drawer: true',
      'toggleEdgeSlot()',
      'toggleEdgeSlotDrawer()',
    ],
    keywords: [
      'drawer',
      'slide-over',
      'overlay',
      'toggleedgeslotdrawer',
      '드로어',
      '서랍',
      '오버레이',
    ],
  },
  {
    id: 'presets-and-commands',
    category: 'tutorial',
    folderPath: 'examples/tutorial/presets-and-commands',
    trackId: 'track2',
    stepBadge: 'STEP 09',
    shortTitle: 'Layout Presets & Command Palette',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '레이아웃 프리셋 원클릭 전환 & 커맨드 팔레트(Ctrl+K)',
      en: 'Workspace Layout Presets & Command Palette (Ctrl+K)',
    },
    summary: {
      ko: 'presets — 코딩·디버깅·집중 모드 등 사전 정의된 레이아웃 구성을 등록하고 applyPreset()이나 커맨드 팔레트(Ctrl+K)로 즉시 전환합니다.\ncommands — Ctrl+K 커맨드 팔레트에 앱 고유 명령과 단축키를 통합하여 퍼지 검색으로 실행합니다.',
      en: 'presets — Registers predefined workspace layouts and switches between them via applyPreset() or the Command Palette (Ctrl+K).\ncommands — Integrates custom host commands and shortcuts into the Ctrl+K fuzzy-search Command Palette.',
    },
    apiTags: ['presets', 'commands', 'applyPreset()', 'Ctrl+K'],
    keywords: [
      'preset',
      'command',
      'palette',
      'ctrl+k',
      '프리셋',
      '커맨드',
      '팔레트',
    ],
  },

  // ============================================================================
  // Track 3 · Tab Lifecycle, Close Guard & Custom Chrome (Steps 10–13)
  // ============================================================================
  {
    id: 'preview-and-rename',
    category: 'tutorial',
    folderPath: 'examples/tutorial/preview-and-rename',
    trackId: 'track3',
    stepBadge: 'STEP 10',
    shortTitle: 'Preview Tabs & Inline Rename (F2)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '이탤릭 프리뷰 탭(preview) 승격 & 인라인 탭 이름 변경(F2 / onRenameView)',
      en: 'Italic Preview Tab Promotion & Inline Tab Rename (F2)',
    },
    summary: {
      ko: 'preview: true — 파일 탐색기 단일 클릭 시 이탤릭체 임시 탭 슬롯 1개를 재사용하며, 더블클릭 또는 promotePreviewView()로 일반 탭으로 승격합니다.\nrenamable: true & onRenameView — 활성 탭에서 F2 키를 눌러 탭 제목을 인라인 편집하고 변경 결과를 콜백으로 수신합니다.',
      en: 'preview: true — Reuses a single italic preview slot on single-click, and promotes to a permanent tab on double-click or promotePreviewView().\nrenamable: true & onRenameView — Enables inline tab title editing via F2 with rename notifications.',
    },
    apiTags: [
      'preview: true',
      'promotePreviewView()',
      'renamable: true',
      'onRenameView',
    ],
    keywords: [
      'preview',
      'italic',
      'promote',
      'rename',
      'f2',
      '프리뷰',
      '이름변경',
    ],
  },
  {
    id: 'tab-states-and-bulk-close',
    category: 'tutorial',
    folderPath: 'examples/tutorial/tab-states-and-bulk-close',
    trackId: 'track3',
    stepBadge: 'STEP 11',
    shortTitle: 'Pinned, Dirty (●), Badges & Bulk Close',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '고정 탭(pinned) · 미저장 도트(dirty ●) · 실시간 배지(badge) & 일괄 닫기',
      en: 'Pinned Tabs, Dirty Dot (●), Live Badges & Bulk Close',
    },
    summary: {
      ko: 'pinned / dirty (●) / badge — 탭 고정, 미저장 도트(●), 실시간 카운트 배지를 런타임에 토글합니다.\ncloseSavedViews(groupId) — 일반 저장 탭만 일괄 닫으면서 고정(pinned) 탭과 미저장(dirty) 탭은 자동으로 보호합니다.',
      en: 'pinned / dirty (●) / badge — Toggles tab pinning, unsaved dirty indicators (●), and live count badges at runtime.\ncloseSavedViews(groupId) — Bulk-closes clean tabs while automatically protecting pinned and dirty tabs.',
    },
    apiTags: ['pinned: true', 'dirty: true', 'badge', 'closeSavedViews()'],
    keywords: [
      'pin',
      'pinned',
      'dirty',
      'badge',
      'bulk',
      'closesavedviews',
      '고정',
      '미저장',
      '배지',
      '일괄닫기',
    ],
  },
  {
    id: 'close-guard',
    category: 'tutorial',
    folderPath: 'examples/tutorial/close-guard',
    trackId: 'track3',
    stepBadge: 'STEP 12',
    shortTitle: 'Async Close Guard (Promise Modal)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '비동기 탭 닫기 보호 모달 (onBeforeCloseView Promise 인터셉터)',
      en: 'Async Tab Close Guard (onBeforeCloseView Promise Interceptor)',
    },
    summary: {
      ko: 'onBeforeCloseView — 탭 닫기 버튼(×)이나 휠 클릭 시 호출되며, Promise<boolean>을 반환해 닫기 진행 여부를 비동기로 결정합니다.\ndirty: true 탭을 닫으려 할 때 커스텀 확인 모달을 띄워 닫기를 취소(false)하거나 변경사항 파기 후 승인(true)할 수 있습니다.',
      en: 'onBeforeCloseView — Intercepts tab close actions and awaits a Promise<boolean> before removing the view.\nPrompts a custom confirmation modal on dirty: true tabs to cancel (false) or confirm discard (true).',
    },
    apiTags: ['onBeforeCloseView', 'Promise<boolean>'],
    keywords: [
      'close',
      'guard',
      'promise',
      'modal',
      'confirm',
      '닫기',
      '보호',
    ],
  },
  {
    id: 'custom-tab-and-menus',
    category: 'tutorial',
    folderPath: 'examples/tutorial/custom-tab-and-menus',
    trackId: 'track3',
    stepBadge: 'STEP 13',
    shortTitle: 'Custom Tab Chrome & Context Menus',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '커스텀 탭 렌더러(renderTab) · 그룹 헤더 버튼 & 우클릭 메뉴 확장',
      en: 'Custom Tab Renderer (renderTab), Header Actions & Context Menus',
    },
    summary: {
      ko: 'renderTab — 기본 탭(defaultTab) 앞뒤에 상태 도트와 지연시간 배지를 합성합니다.\nrenderGroupHeaderActions & onDuplicateView — 그룹 헤더 우측에 커스텀 버튼을 추가하고 단일 탭 분할 시 사본을 복제합니다.\ngetTabContextMenuItems — 탭 우클릭 컨텍스트 메뉴에 커스텀 항목을 주입합니다.',
      en: 'renderTab — Wraps defaultTab with custom status dots and latency badges.\nrenderGroupHeaderActions & onDuplicateView — Adds custom group header buttons and clones single-tab groups on split.\ngetTabContextMenuItems — Appends custom actions to the tab right-click menu.',
    },
    apiTags: [
      'renderTab',
      'renderGroupHeaderActions',
      'onDuplicateView',
      'getTabContextMenuItems',
    ],
    keywords: [
      'rendertab',
      'custom',
      'header',
      'contextmenu',
      '커스텀탭',
      '우클릭',
    ],
  },

  // ============================================================================
  // Track 4 · External Control, Multi-Window & Persistence (Steps 14–19)
  // ============================================================================
  {
    id: 'controller-and-dynamic-views',
    category: 'tutorial',
    folderPath: 'examples/tutorial/controller-and-dynamic-views',
    trackId: 'track4',
    stepBadge: 'STEP 14',
    shortTitle: 'External Controller & Dynamic Views',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부 툴바 제어(ref / onReady) & 런타임 동적 파라미터 탭 생성(params)',
      en: 'External Host Control (ref / onReady) & Runtime Dynamic Views',
    },
    summary: {
      ko: 'ref / onReady — 외부 툴바에서 포커스 이동(focusAdjacentGroup), 활성 그룹 분할(splitActiveGroup), 인접 그룹 탭 이동(moveActiveViewToAdjacentGroup), Zen 최대화를 제어합니다.\nopenView(id, { templateId, params }) — 등록된 템플릿 뷰를 복제하고 커스텀 파라미터(params)를 주입해 동적 탭을 생성합니다.',
      en: 'ref / onReady — Drive spatial focus, active group split (splitActiveGroup), adjacent tab move (moveActiveViewToAdjacentGroup), and Zen maximize from an external toolbar.\nopenView(id, { templateId, params }) — Clone a registered template view with custom runtime params.',
    },
    apiTags: [
      'ref / onReady',
      'openView(id, { templateId, params })',
      'splitActiveGroup()',
      'moveActiveViewToAdjacentGroup()',
    ],
    keywords: [
      'controller',
      'external',
      'dynamic',
      'templateid',
      'params',
      'zen',
      '외부제어',
      '동적탭',
    ],
  },
  {
    id: 'floating-and-state-keepalive',
    category: 'tutorial',
    folderPath: 'examples/tutorial/floating-and-state-keepalive',
    trackId: 'track4',
    stepBadge: 'STEP 15',
    shortTitle: 'Floating Windows & State Keep-Alive',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '플로팅 윈도우(Tear-Off) 분리 & 이동 시 컴포넌트 상태 100% 보존',
      en: 'Tear-Off Floating Windows & 100% Component State Preservation',
    },
    summary: {
      ko: 'eagerMount: true — 비활성 백그라운드 탭도 초기 로드 즉시 마운트하여 백그라운드 루프나 스트림을 유지합니다.\nfloatView() / Alt+Drag — 탭을 8방향 리사이즈 플로팅 창으로 분리·접기(Roll-up)·재도킹해도 언마운트 없이 컴포넌트 상태가 100% 보존됩니다.',
      en: 'eagerMount: true — Mounts background tabs immediately on startup without waiting for first selection.\nfloatView() / Alt+Drag — Detach tabs into 8-way resizable floating windows and re-dock them with zero unmount.',
    },
    apiTags: [
      'floatView()',
      'redockFloatingGroup()',
      'eagerMount: true',
      'Zero-Unmount',
    ],
    keywords: [
      'floating',
      'floatview',
      'tear-off',
      'zero-unmount',
      'keep-alive',
      '플로팅',
      '상태보존',
    ],
  },
  {
    id: 'popout-window',
    category: 'tutorial',
    folderPath: 'examples/tutorial/popout-window',
    trackId: 'track4',
    stepBadge: 'STEP 16',
    shortTitle: 'Multi-Monitor OS Pop-out Window',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '멀티 모니터 OS 브라우저 창 팝아웃 (popoutView · popoutGroup · 본체 복귀)',
      en: 'Multi-Monitor OS Browser Pop-out (popoutView & dockBackPopoutView)',
    },
    summary: {
      ko: 'popoutView() / popoutGroup() — 단일 탭 또는 그룹 전체를 네이티브 OS 브라우저 창(window.open)으로 분리하여 서브 모니터에 배치합니다.\ndockBackPopoutView() — 테마 스타일시트와 내부 상태가 실시간 동기화되며, 언제든 본체 그리드로 복귀시킬 수 있습니다.',
      en: 'popoutView() / popoutGroup() — Detach single tabs or entire groups into native OS browser windows (window.open) for multi-monitor workflows.\ndockBackPopoutView() — Keeps theme stylesheets and component state synchronized with instant recall.',
    },
    apiTags: ['popoutView()', 'popoutGroup()', 'dockBackPopoutView()'],
    keywords: [
      'popout',
      'window.open',
      'multi-monitor',
      'portal',
      '팝아웃',
      '멀티모니터',
    ],
  },
  {
    id: 'persistence-and-history',
    category: 'tutorial',
    folderPath: 'examples/tutorial/persistence-and-history',
    trackId: 'track4',
    stepBadge: 'STEP 17',
    shortTitle: 'Auto-Save, JSON Snapshot & Undo (Alt+Z)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '자동 저장(storageKey) · JSON 스냅샷 직렬화 & 레이아웃 실행 취소(Alt+Z)',
      en: 'Auto Persistence (storageKey), JSON Snapshot & Layout Undo (Alt+Z)',
    },
    summary: {
      ko: 'storageKey & storageVersion — 레이아웃 변경 시 localStorage에 자동 저장하고 버전 호환성을 검증합니다.\nexportLayoutJson() / importLayoutJson() — 동적 탭(params)과 플로팅 창까지 포함한 전체 상태를 JSON으로 직렬화·복원합니다.\nundoLayout() / redoLayout() — 최대 50단계의 레이아웃 변경 이력을 Alt+Z / Alt+Shift+Z로 되돌립니다.',
      en: 'storageKey & storageVersion — Automatically persists layout changes to localStorage with version migration safety.\nexportLayoutJson() / importLayoutJson() — Serializes and restores full workspace snapshots including dynamic views.\nundoLayout() / redoLayout() — Traverses up to 50 layout history steps via Alt+Z / Alt+Shift+Z.',
    },
    apiTags: [
      'storageKey',
      'exportLayoutJson()',
      'importLayoutJson()',
      'undoLayout() / Alt+Z',
    ],
    keywords: [
      'storagekey',
      'json',
      'snapshot',
      'export',
      'import',
      'undo',
      'redo',
      'alt+z',
      '저장',
      '스냅샷',
      '히스토리',
    ],
  },
  {
    id: 'responsive-and-resize',
    category: 'tutorial',
    folderPath: 'examples/tutorial/responsive-and-resize',
    trackId: 'track4',
    stepBadge: 'STEP 18',
    shortTitle: 'Responsive Collapse & Live Resize',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '반응형 사이드바 자동 접힘(responsiveCollapse) & 실시간 리사이즈 콜백(onViewResize)',
      en: 'Responsive Auto-Collapse & Real-Time Resize Callback (onViewResize)',
    },
    summary: {
      ko: 'responsiveCollapse: { rightCollapseWidth: 920, leftCollapseWidth: 680 } — 화면 폭이 줄어들면 우측(920px 미만) → 좌측(680px 미만) 순서로 사이드바를 자동 접어 중앙 영역을 확보합니다.\nonViewResize(event) — 구분선 드래그 및 창 크기 조절 시 120fps 실시간 픽셀 크기를 콜백으로 스트리밍합니다.',
      en: 'responsiveCollapse: { rightCollapseWidth: 920, leftCollapseWidth: 680 } — Automatically folds right (<920px) then left (<680px) sidebars as the viewport narrows.\nonViewResize(event) — Streams 120fps real-time pixel dimensions during splitter drags and window resizes.',
    },
    apiTags: [
      'responsiveCollapse: { rightCollapseWidth, leftCollapseWidth }',
      'onViewResize(event)',
    ],
    keywords: [
      'responsive',
      'collapse',
      'resize',
      'onviewresize',
      '120fps',
      '반응형',
      '리사이즈',
    ],
  },
  {
    id: 'themes-and-i18n',
    category: 'tutorial',
    folderPath: 'examples/tutorial/themes-and-i18n',
    trackId: 'track4',
    stepBadge: 'STEP 19',
    shortTitle: 'Themes, Brand Tokens & i18n',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '내장 테마 전환(setTheme) · 브랜드 디자인 토큰(customTheme) & 다국어(locale / localeStrings)',
      en: 'Built-in Themes (setTheme), Brand Tokens (customTheme) & Runtime i18n (locale)',
    },
    summary: {
      ko: 'setTheme(\'dark\' | \'light\') & customTheme — 내장 다크·라이트 테마를 즉시 전환하고, 브랜드 액센트 색상·라운드 등 개별 CSS 디자인 토큰을 오버라이드합니다.\nlocale / setLocale(\'ko\' | \'en\') & localeStrings — 컨텍스트 메뉴·커맨드 팔레트(Ctrl+K)의 UI 언어를 실시간 전환하고 특정 문구를 커스터마이징합니다.',
      en: 'setTheme(\'dark\' | \'light\') & customTheme — Switch built-in dark/light themes at runtime and override individual brand CSS tokens.\nlocale / setLocale(\'ko\' | \'en\') & localeStrings — Toggle Korean/English UI menus at runtime and customize specific dictionary strings.',
    },
    apiTags: [
      'setTheme()',
      'customTheme',
      'locale / setLocale()',
      'localeStrings',
    ],
    keywords: [
      'theme',
      'dark',
      'light',
      'customtheme',
      'token',
      'locale',
      'i18n',
      'localestrings',
      '테마',
      '다국어',
      '디자인토큰',
    ],
  },
];

export const CURRICULUM_STEPS: CurriculumStepItem[] =
  RAW_CURRICULUM_STEPS.map((def, idx) => defineCurriculumStep(def, idx));
