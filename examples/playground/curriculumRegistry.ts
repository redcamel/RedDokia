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
  persistence: {
    storageKey: 'reddokia-tutorial-persistence-v1',
  },
};

export type TrackId =
  | 'track1'
  | 'track2'
  | 'track3'
  | 'track4'
  | 'track5'
  | 'track6';

export interface CurriculumStepItem {
  id: string;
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
    title: {
      ko: '🌱 Track 1 · 코어 레이아웃 & 크기 제약',
      en: '🌱 Track 1 · Core Layout & Size Constraints',
    },
  },
  {
    id: 'track2',
    title: {
      ko: '🛠️ Track 2 · 워크벤치 쉘',
      en: '🛠️ Track 2 · Workbench Shell',
    },
  },
  {
    id: 'track3',
    title: {
      ko: '📑 Track 3 · 탭 & 그룹 인터랙션',
      en: '📑 Track 3 · Tab & Group Interactions',
    },
  },
  {
    id: 'track4',
    title: {
      ko: '🎛️ Track 4 · 컨트롤러 & 외부 드래그',
      en: '🎛️ Track 4 · Controller & External Drag',
    },
  },
  {
    id: 'track5',
    title: {
      ko: '🚀 Track 5 · 멀티 윈도우 & 라이프사이클',
      en: '🚀 Track 5 · Multi-Window & View Lifecycle',
    },
  },
  {
    id: 'track6',
    title: {
      ko: '🎨 Track 6 · 영속성 · 테마 & 다국어',
      en: '🎨 Track 6 · Persistence, Themes & i18n',
    },
  },
];

const RAW_CURRICULUM_STEPS: CurriculumStepDefinition[] = [
  // ============================================================================
  // Track 1 · Core Layout & Size Constraints (Steps 01–05)
  // ============================================================================
  {
    id: 'quickstart',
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
    id: 'empty-contents',
    folderPath: 'examples/tutorial/empty-contents',
    trackId: 'track1',
    stepBadge: 'STEP 05',
    shortTitle: 'Empty Contents Welcome Screen',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '빈 본문 Welcome 화면 — renderEmptyContents',
      en: 'Empty Contents Welcome Screen — renderEmptyContents',
    },
    summary: {
      ko: 'contents 영역의 모든 탭을 닫아도 본문 영역이 무너지지 않고 커스텀 시작 화면(renderEmptyContents)을 표시합니다.\n빈 화면의 버튼에서 controller.openView()를 호출해 문서를 다시 열 수 있습니다.',
      en: 'When all tabs in contents are closed, the document stage stays open and renders your custom renderEmptyContents screen.\nUse controller.openView() from the empty screen to reopen documents.',
    },
    apiTags: ['renderEmptyContents', 'emptyBehavior', 'controller.openView()'],
    keywords: ['contents', 'empty', 'welcome', '빈화면', '웰컴'],
  },
  {
    id: 'locked-and-headerless',
    folderPath: 'examples/tutorial/locked-and-headerless',
    trackId: 'track1',
    stepBadge: 'STEP 06',
    shortTitle: 'Locked & Headerless Groups',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '그룹 잠금(locked) & 헤더 숨김(showHeader: false)',
      en: 'Locked (locked) & Headerless (showHeader: false) Groups',
    },
    summary: {
      ko: 'showHeader: false로 탭 바를 숨겨 키오스크/프리뷰 영역을 구성하고, locked: true로 외부 탭 드롭·분할·닫기를 차단합니다.\nsetGroupOptions() 및 toggleGroupLock()으로 런타임 전환도 가능합니다.',
      en: 'Hide tab bars with showHeader: false for chromeless preview/kiosk zones, and block incoming drops or closes via locked: true.\nToggle both options at runtime via setGroupOptions() and toggleGroupLock().',
    },
    apiTags: [
      'showHeader: false',
      'locked: true',
      'setGroupOptions()',
      'toggleGroupLock()',
    ],
    keywords: [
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
  // Track 2 · Workbench Shell & Design Customization (Steps 06–09)
  // ============================================================================
  {
    id: 'edgebar-sidebars',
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
      ko: "layoutSchema의 topBar({ logoText, title, menus, renderRight: TopBarRight })와 statusBar({ renderRight: StatusBarRight })로 상단바·상태바를 선언합니다.\ntopBar.menus에 데이터 배열만 전달하면 다단계 서브메뉴(>)를 포함한 데스크톱 메뉴바가 자동 생성되며, 우측 슬롯은 개별 컴포넌트 파일로 연결합니다.",
      en: "Configure topBar ({ logoText, title, menus, renderRight: TopBarRight }) and statusBar ({ renderRight: StatusBarRight }) declaratively in layoutSchema.\nPass a pure data array to topBar.menus to automatically render a desktop menu bar with cascading submenus (>).",
    },
    apiTags: [
      'topBar.menus',
      'statusBar',
      'renderLeft / renderRight',
      'TopBarRight / StatusBarRight',
    ],
    keywords: ['topbar', 'statusbar', 'shell', 'chrome', '상단바', '상태바'],
  },
  // ============================================================================
  // Track 3 · Group/Tab Extensions & Runtime Control (Steps 08–12)
  // ============================================================================
  {
    id: 'group-header-actions',
    folderPath: 'examples/tutorial/group-header-actions',
    trackId: 'track3',
    stepBadge: 'STEP 08',
    shortTitle: 'Group Header Custom Actions',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '그룹 헤더 우측 커스텀 액션 슬롯 (renderGroupActions)',
      en: 'Custom Group Header Actions Slot (renderGroupActions)',
    },
    summary: {
      ko: 'renderGroupActions — 각 도킹 그룹 탭 바 우측(잠금·최대화 버튼 앞)에 `+`(현재 그룹에 탭 추가), `◫`(좌우 분할) 같은 도메인 전용 액션 버튼을 프레임워크 컴포넌트로 주입합니다.',
      en: 'renderGroupActions — Injects framework-native custom action buttons (`+` add tab, `◫` split group) into the right side of every docked group header bar.',
    },
    apiTags: ['renderGroupActions', 'RedDokiaGroupActionsRenderProps'],
    keywords: [
      'groupactions',
      'rendergroupactions',
      'header',
      'toolbar',
      'slot',
      '그룹액션',
      '헤더버튼',
    ],
  },
  {
    id: 'tab-context-menus',
    folderPath: 'examples/tutorial/tab-context-menus',
    trackId: 'track3',
    stepBadge: 'STEP 09',
    shortTitle: 'Tab Right-Click Context Menus',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '탭 우클릭 커스텀 컨텍스트 메뉴 확장 (getTabContextMenuItems)',
      en: 'Custom Tab Right-Click Context Menus (getTabContextMenuItems)',
    },
    summary: {
      ko: 'getTabContextMenuItems — 기본 탭 우클릭 컨텍스트 메뉴에 구분선·아이콘이 포함된 앱 전용 항목을 추가하고 updateView()로 탭 제목/메타데이터를 실시간 갱신합니다.',
      en: 'getTabContextMenuItems — Appends custom domain menu items with icons and dividers to the built-in tab right-click menu and updates tab metadata via updateView().',
    },
    apiTags: ['getTabContextMenuItems', 'updateView()'],
    keywords: [
      'custom',
      'contextmenu',
      'rightclick',
      '우클릭',
      '컨텍스트메뉴',
    ],
  },
  {
    id: 'tab-states-and-bulk-close',
    folderPath: 'examples/tutorial/tab-states-and-bulk-close',
    trackId: 'track3',
    stepBadge: 'STEP 10',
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
    folderPath: 'examples/tutorial/close-guard',
    trackId: 'track3',
    stepBadge: 'STEP 11',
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
  // ============================================================================
  // Track 4 · Controller & External Drag (Steps 12–13)
  // ============================================================================
  {
    id: 'controller-and-dynamic-views',
    folderPath: 'examples/tutorial/controller-and-dynamic-views',
    trackId: 'track4',
    stepBadge: 'STEP 12',
    shortTitle: 'External Controller & Dynamic Views',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부 컨트롤러 제어(ref / setLayout) & 런타임 동적 파라미터 탭(openView)',
      en: 'External Host Control (ref / setLayout) & Runtime Dynamic Views (openView)',
    },
    summary: {
      ko: 'ref / onReady — 외부 툴바에서 활성 그룹 분할(splitGroup), 사이드 패널 토글(toggleSidePanel), Zen 최대화(toggleMaximizeGroup), 레이아웃 전환(setLayout) 및 초기화(resetLayout)를 제어합니다.\nopenView(id, { templateId, params }) — 고정 ID 탭은 이미 열려 있으면 포커스하고 닫혀 있으면 다시 열며, 동적 ID로 파라미터화된 새 탭을 무한 복제합니다.',
      en: 'ref / onReady — Drive group splitting (splitGroup), side panel toggling (toggleSidePanel), Zen maximize (toggleMaximizeGroup), layout switching (setLayout), and layout reset from an external toolbar.\nopenView(id, { templateId, params }) — Focuses an already-open fixed-ID tab or reopens it if closed, and clones parameterized runtime views on demand.',
    },
    apiTags: [
      'ref / onReady',
      'openView(id, { templateId, params })',
      'splitGroup()',
      'toggleSidePanel()',
      'setLayout() / resetLayout()',
      'toggleMaximizeGroup()',
    ],
    keywords: [
      'controller',
      'external',
      'dynamic',
      'templateid',
      'params',
      'openview',
      'setlayout',
      'resetlayout',
      'zen',
      '외부제어',
      '동적탭',
      '레이아웃전환',
    ],
  },
  {
    id: 'external-drag-and-drop',
    folderPath: 'examples/tutorial/external-drag-and-drop',
    trackId: 'track4',
    stepBadge: 'STEP 13',
    shortTitle: 'External Palette Drag & OS File Drop',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부 위젯 팔레트 드래그(startExternalDrag) & OS 로컬 파일 드롭(onExternalNativeDrop)',
      en: 'External Widget Palette Drag (startExternalDrag) & OS File Drop (onExternalNativeDrop)',
    },
    summary: {
      ko: 'startExternalDrag() — 도킹 영역 바깥의 툴바·팔레트 위젯 카드를 포인터로 끌어 그리드 5방향 어디든 즉시 도킹합니다.\nonExternalNativeDrop — HTML5 드래그 칩 또는 OS 파일 탐색기에서 로컬 파일을 끌어다 놓으면 실시간 도킹 프리뷰와 함께 새 탭으로 생성합니다.',
      en: 'startExternalDrag() — Drag external toolbar or palette widget cards into any 5-zone dock target with live preview.\nonExternalNativeDrop — Drop HTML5 draggable chips or real OS files directly onto the grid to spawn tabs automatically.',
    },
    apiTags: [
      'startExternalDrag()',
      'onExternalNativeDrop',
      'templateId',
      'params',
    ],
    keywords: [
      'drag',
      'drop',
      'external',
      'palette',
      'widget',
      'file',
      'native',
      'dnd',
      'startexternaldrag',
      'onexternalnativedrop',
      '외부드래그',
      '파일드롭',
      '팔레트',
    ],
  },

  // ============================================================================
  // Track 5 · Multi-Window & View Lifecycle (Steps 14–16)
  // ============================================================================
  {
    id: 'floating-and-state-keepalive',
    folderPath: 'examples/tutorial/floating-and-state-keepalive',
    trackId: 'track5',
    stepBadge: 'STEP 14',
    shortTitle: 'Floating Windows & State Keep-Alive',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '플로팅 윈도우(Tear-Off) 분리 & 이동 시 컴포넌트 상태 100% 보존',
      en: 'Tear-Off Floating Windows & 100% Component State Preservation',
    },
    summary: {
      ko: 'eagerMount: true — 비활성 백그라운드 탭도 초기 로드 즉시 마운트하여 백그라운드 루프나 스트림을 유지합니다.\nfloatView() / Alt+Drag — 탭을 8방향 리사이즈 플로팅 창으로 분리·재도킹해도 언마운트 없이 컴포넌트 상태가 100% 보존됩니다.',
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
    folderPath: 'examples/tutorial/popout-window',
    trackId: 'track5',
    stepBadge: 'STEP 15',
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
    id: 'view-resize-and-visibility',
    folderPath: 'examples/tutorial/view-resize-and-visibility',
    trackId: 'track5',
    stepBadge: 'STEP 16',
    shortTitle: 'View Resize & Visibility Lifecycle',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '뷰 리사이즈(onViewResize · width/height) & 비활성 탭 가시성 제어(isActive / visible)',
      en: 'View Resize (onViewResize · width/height) & Visibility Lifecycle (isActive / visible)',
    },
    summary: {
      ko: 'onViewResize · width / height — 새시 드래그나 창 리사이즈 시 HiDPI <canvas>·차트·에디터 해상도를 실시간 재조정합니다.\nisActive / visible — 다른 탭으로 가려지면 requestAnimationFrame 루프를 자동 일시정지해 CPU/GPU 자원을 절약하고, 복귀 시 기존 프레임에서 즉시 재개합니다.',
      en: 'onViewResize · width / height — Dynamically resizes HiDPI <canvas>, charts, and editors in real time as sashes or viewports move.\nisActive / visible — Automatically pauses requestAnimationFrame loops when hidden behind another tab and resumes seamlessly without unmounting.',
    },
    apiTags: [
      'onViewResize',
      'width / height',
      'isActive / visible',
      'geometry.viewRects',
    ],
    keywords: [
      'resize',
      'onviewresize',
      'canvas',
      'hidpi',
      'visibility',
      'isactive',
      'pause',
      'raf',
      'webgl',
      'chart',
      '리사이즈',
      '캔버스',
      '가시성',
      '일시정지',
    ],
  },

  // ============================================================================
  // Track 6 · Persistence, Themes & i18n (Steps 17–18)
  // ============================================================================
  {
    id: 'persistence',
    folderPath: 'examples/tutorial/persistence',
    trackId: 'track6',
    stepBadge: 'STEP 17',
    shortTitle: 'Auto-Save & JSON Snapshot Persistence',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '자동 저장(storageKey) & JSON 스냅샷 직렬화·복원(exportLayoutJson / importLayoutJson)',
      en: 'Auto Persistence (storageKey) & JSON Snapshot Serialization',
    },
    summary: {
      ko: 'storageKey — 레이아웃 변경 시 localStorage에 자동 저장하고 새로고침 시 복원합니다.\nexportLayoutJson() / importLayoutJson() — 동적 탭(params)과 플로팅 창까지 포함한 전체 상태를 JSON으로 직렬화·복원합니다.',
      en: 'storageKey — Automatically persists layout changes to localStorage and restores them across reloads.\nexportLayoutJson() / importLayoutJson() — Serializes and restores full workspace snapshots including dynamic views.',
    },
    apiTags: [
      'storageKey',
      'exportLayoutJson()',
      'importLayoutJson()',
      'resetLayout()',
    ],
    keywords: [
      'storagekey',
      'json',
      'snapshot',
      'export',
      'import',
      'persistence',
      '저장',
      '스냅샷',
      '영속화',
    ],
  },
  {
    id: 'themes-and-tokens',
    folderPath: 'examples/tutorial/themes-and-tokens',
    trackId: 'track6',
    stepBadge: 'STEP 19',
    shortTitle: 'Themes & Brand Design Tokens',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '내장 테마 전환(setTheme) & 브랜드 디자인 토큰(customTheme)',
      en: 'Built-in Themes (setTheme) & Brand Design Tokens (customTheme)',
    },
    summary: {
      ko: "setTheme('dark' | 'light') — 내장 다크·라이트 테마를 런타임에 즉시 전환합니다.\ncustomTheme — 활성 테마 위에 브랜드 액센트 색상·라운드 등 개별 CSS 디자인 토큰을 오버라이드하고 실시간 스와치를 확인합니다.",
      en: "setTheme('dark' | 'light') — Switch built-in dark and light themes at runtime.\ncustomTheme — Override individual brand CSS design tokens on top of the active theme and inspect live swatches.",
    },
    apiTags: ['setTheme()', 'customTheme', '--rd-* tokens'],
    keywords: [
      'theme',
      'dark',
      'light',
      'customtheme',
      'token',
      '테마',
      '디자인토큰',
    ],
  },
  {
    id: 'i18n-and-locale',
    folderPath: 'examples/tutorial/i18n-and-locale',
    trackId: 'track6',
    stepBadge: 'STEP 20',
    shortTitle: 'Runtime i18n & Locale Strings',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '다국어 로케일 전환(setLocale) & UI 문구 오버라이드(localeStrings)',
      en: 'Runtime Locale Switching (setLocale) & UI String Overrides (localeStrings)',
    },
    summary: {
      ko: "locale / setLocale('ko' | 'en') — 탭 컨텍스트 메뉴와 툴팁 UI 언어를 런타임에 즉시 전환합니다.\nlocaleStrings — 전체 사전을 교체하지 않고 원하는 특정 문구(예: closeTabTooltip)만 부분 오버라이드합니다.",
      en: "locale / setLocale('ko' | 'en') — Switch tab context menu and tooltip UI languages at runtime.\nlocaleStrings — Override individual UI strings (such as closeTabTooltip) without replacing the full dictionary.",
    },
    apiTags: ['locale', 'setLocale()', 'getLocale()', 'localeStrings'],
    keywords: [
      'locale',
      'i18n',
      'localestrings',
      'korean',
      'english',
      '다국어',
      '로케일',
    ],
  },
];

export const CURRICULUM_STEPS: CurriculumStepItem[] =
  RAW_CURRICULUM_STEPS.map((def, idx) => defineCurriculumStep(def, idx));
