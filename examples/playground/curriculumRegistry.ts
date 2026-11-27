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
    '../showcase/*/*.ts',
    '../showcase/**/{react,vue,svelte,vanilla}/*',
  ],
  { query: '?raw', import: 'default' }
);

const STANDARD_STEP_STATIC_PROPS: Record<string, Partial<RedDokiaProps>> = {
  persistence: {
    storageKey: 'reddokia-tutorial-persistence-v1',
  },
};

export type CurriculumCategory = 'tutorial' | 'showcase';

export type TrackId =
  | 'track1'
  | 'track2'
  | 'track3'
  | 'track4'
  | 'track5'
  | 'track6'
  | 'showcase';

export interface CurriculumStepItem {
  id: string;
  category: CurriculumCategory;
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
  'category' | 'Component' | 'loadFiles'
> & {
  category?: CurriculumCategory;
};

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
    const stepRelPath = folderPath.replace(/^examples\//, '');
    const stepDirName = stepRelPath.split('/').pop()!;
    comp = React.lazy(async () => ({
      default: createStandardStepStageHost(
        stepRelPath,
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

  const sharedRootKeys = Object.keys(rawModules)
    .filter((key) => {
      if (!key.startsWith(`${prefix}/`)) return false;
      const fileName = key.slice(prefix.length + 1);
      return !fileName.includes('/') && fileName !== 'layoutSchema.ts';
    })
    .sort();

  const [
    fwLayoutRaw,
    rootLayoutRaw,
    viewsSchemaTs,
    indexRaw,
    ...panelAndSharedRaws
  ] = await Promise.all([
    loadRaw(`${fwPrefix}/layoutSchema.ts`),
    loadRaw(`${prefix}/layoutSchema.ts`),
    loadRaw(`${fwPrefix}/viewsSchema.ts`),
    loadRaw(`${fwPrefix}/${indexFile}`),
    ...panelKeys.map((k) => loadRaw(k)),
    ...sharedRootKeys.map((k) => loadRaw(k)),
  ]);
  const layoutSchemaTs = fwLayoutRaw || rootLayoutRaw;
  const panelRaws = panelAndSharedRaws.slice(0, panelKeys.length);
  const sharedRootRaws = panelAndSharedRaws.slice(panelKeys.length);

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
  sharedRootKeys.forEach((key, idx) => {
    const code = sharedRootRaws[idx];
    if (code) {
      extraEntries.push({
        label: key.slice(prefix.length + 1),
        code,
        orderIdx: 999999 + idx,
      });
    }
  });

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
  const category: CurriculumCategory = def.category ?? 'tutorial';
  return {
    ...def,
    category,
    stepBadge:
      category === 'showcase'
        ? `SHOWCASE ${String(index + 1).padStart(2, '0')}`
        : `STEP ${String(index + 1).padStart(2, '0')}`,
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
  // Track 1 · Core Layout & Size Constraints (Steps 01–06)
  // ============================================================================
  {
    id: 'quickstart',
    folderPath: 'examples/tutorial/quickstart',
    trackId: 'track1',
    stepBadge: 'STEP 01',
    shortTitle: 'Hello World (Quickstart)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: 'Hello World — 첫 도킹 워크스페이스 띄우기',
      en: 'Hello World — Your First Docking Workspace',
    },
    summary: {
      ko: '일반 컴포넌트를 views에 등록하고 contents에 배치하기만 하면 드래그·분할·리사이즈가 바로 동작합니다.\n직접 해보기: 탭을 끌어 다른 영역에 합치거나, 가운데 경계선을 드래그해 크기를 조절해 보세요.',
      en: 'Register plain components in views and place them in contents to get instant drag, split, and resize support.\nTry it: Drag a tab onto the other panel to merge, or drag the center divider to resize.',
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
      ko: '멀티 탭 그룹 — 초기 활성 탭 · 아이콘 · 닫기 방지',
      en: 'Multi-Tab Groups — Active Tab, Icons & Non-Closable Tabs',
    },
    summary: {
      ko: '한 그룹 안에 여러 탭을 묶어 배치하고, 초기 선택 탭(activeViewId), 내장 아이콘(RedDokiaIcons), 닫기 방지(closable: false)를 설정합니다.\n직접 해보기: 탭을 클릭해 전환하고, 닫기 버튼(×)이 없는 고정 탭과 일반 탭의 차이를 확인해 보세요.',
      en: 'Stack multiple tabs inside a group with an initial active tab (activeViewId), built-in icons (RedDokiaIcons), and close protection (closable: false).\nTry it: Switch between tabs and compare regular closable tabs with non-closable ones.',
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
      ko: '다중 중첩 분할 — 좌우(row) · 위아래(col) 그리드 구성',
      en: 'Nested Splits — Combining Left-Right (row) & Top-Bottom (col)',
    },
    summary: {
      ko: '좌우 배치(row, 기본값)와 위아래 배치(col)를 중첩해 2×2 같은 복합 분할 레이아웃을 선언합니다.\n직접 해보기: 아무 경계선이나 드래그해 비율을 바꾼 뒤, 경계선을 더블클릭해 50:50으로 균등 정렬해 보세요.',
      en: 'Nest left-right splits (row, default) and top-bottom splits (col) to build multi-pane grids.\nTry it: Drag any divider to resize, then double-click the divider to equalize 50:50.',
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
      ko: '크기 제약 — 고정 폭 · 최소/최대 한계 · 밀어서 접기',
      en: 'Size Constraints — Fixed Width, Min/Max Bounds & Snap Collapse',
    },
    summary: {
      ko: '창 크기가 변해도 폭을 유지하는 fixed, 드래그 범위를 제한하는 minSize/maxSize, 끝까지 밀면 자동으로 접히는 snap 옵션을 비교합니다.\n직접 해보기: 상단 Viewport Simulator(100% · 840px · 620px)로 고정 폭을 확인하고, 우측 경계선을 끝까지 밀어 접어 보세요.',
      en: 'Compare fixed pixel width on resize, minSize/maxSize drag bounds, and snap-to-collapse when dragged past half of minSize.\nTry it: Switch presets in the Viewport Simulator (100% · 840px · 620px) above, then drag the right divider shut.',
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
      ko: '빈 본문 Welcome 화면 — 모든 탭을 닫았을 때의 시작 화면',
      en: 'Empty Contents Welcome Screen — Custom Fallback When All Tabs Close',
    },
    summary: {
      ko: '본문(contents)의 모든 탭을 닫아도 영역이 사라지지 않고 커스텀 시작 화면(emptyContents)을 표시합니다.\n직접 해보기: Close All Tabs 버튼을 눌러 빈 화면을 확인한 뒤, Reopen 버튼으로 문서를 다시 열어 보세요.',
      en: 'Even after every tab in contents is closed, the document stage stays open and renders your custom emptyContents screen.\nTry it: Click Close All Tabs to see the welcome screen, then reopen a document.',
    },
    apiTags: ['emptyContents', 'emptyBehavior', 'controller.openView()'],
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
      ko: '그룹 잠금 & 헤더 숨김 — 고정 프리뷰·키오스크 영역 보호',
      en: 'Locked & Headerless Groups — Protecting Fixed Preview Zones',
    },
    summary: {
      ko: 'showHeader: false로 탭 바를 숨기고, locked: true로 외부 탭 드롭·분할·닫기를 차단해 고정 프리뷰 영역을 보호합니다.\n직접 해보기: 좌측 탭을 우측 프리뷰 위로 끌어 드롭이 차단되는지 확인하고, 토글 버튼으로 showHeader·locked 상태 변화를 실시간으로 확인해 보세요.',
      en: 'Hide tab bars with showHeader: false and block incoming drops or accidental closes with locked: true.\nTry it: Drag the left tab over the right preview to see drops blocked, then toggle showHeader and locked to watch the live status update.',
    },
    apiTags: [
      'showHeader: false',
      'locked: true',
      'setGroupOptions()',
      'toggleLockGroup()',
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
  // Track 2 · Workbench Shell (Steps 07–08)
  // ============================================================================
  {
    id: 'edgebar-sidebars',
    folderPath: 'examples/tutorial/edgebar-sidebars',
    trackId: 'track2',
    stepBadge: 'STEP 07',
    shortTitle: 'EdgeBar Tool Sidebars',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외곽 사이드바(EdgeBar) — 좌·우·하단 접이식 도구 패널',
      en: 'EdgeBar Tool Sidebars — Collapsible Left, Right & Bottom Rails',
    },
    summary: {
      ko: 'IDE처럼 좌·우·하단 외곽 아이콘 레일에 도구 패널을 배치하고, collapsed: true로 접힌 상태로 시작할 수 있습니다.\n직접 해보기: 우측 레일의 Inspector 아이콘을 클릭해 펼치거나, 레일 아이콘을 우클릭해 숨기기 · 6슬롯 이동 · 도구 창 이름 표시를 체험해 보세요.',
      en: 'Pin collapsible tool panels to IDE-style left, right, and bottom icon rails, optionally starting folded with collapsed: true.\nTry it: Click the Inspector icon on the right rail to expand it, or right-click any rail icon to Hide, Move to any of the 6 slots, or toggle Show Tool Window Names.',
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
    stepBadge: 'STEP 08',
    shortTitle: 'TopBar, StatusBar & Custom Slots',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '상단 메뉴바(TopBar) · 하단 상태바(StatusBar) & 커스텀 슬롯',
      en: 'TopBar Menu, StatusBar & Custom Action Slots',
    },
    summary: {
      ko: 'topBar.menus에 메뉴 데이터만 넘기면 다단계 드롭다운 메뉴바가 자동 생성되며, 상·하단 우측에는 커스텀 컴포넌트를 넣을 수 있습니다.\n직접 해보기: 상단 File · Edit · View 메뉴를 열어 분할·테마 전환을 실행하고, 우측 커스텀 슬롯을 확인해 보세요.',
      en: 'Pass a plain menu array to topBar.menus to generate a desktop menu bar with submenus, and mount custom components in right-side slots.\nTry it: Open the File, Edit, and View menus to trigger workbench actions and inspect the custom right slots.',
    },
    apiTags: [
      'topBar.menus',
      'statusBar',
      'left / right',
      'TopBarRight / StatusBarRight',
    ],
    keywords: ['topbar', 'statusbar', 'shell', 'chrome', '상단바', '상태바'],
  },

  // ============================================================================
  // Track 3 · Tab & Group Interactions (Steps 09–12)
  // ============================================================================
  {
    id: 'group-header-actions',
    folderPath: 'examples/tutorial/group-header-actions',
    trackId: 'track3',
    stepBadge: 'STEP 09',
    shortTitle: 'Group Header Custom Actions',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '그룹 헤더 커스텀 액션 버튼 — 전역 & 뷰별 오버라이드',
      en: 'Group Header Custom Actions — Global & Per-View Override',
    },
    summary: {
      ko: '전역 groupActions(좌측 패널)와 개별 뷰 전용 viewSchema.groupActions(우측 패널)를 좌·우 2개 패널로 나란히 비교합니다.\n직접 해보기: 좌측(+ / ◫)과 우측(● / ★) 헤더 버튼을 각각 눌러 보거나, 두 탭을 한 그룹으로 합쳐 전환해 보세요.',
      en: 'Compare global groupActions (left panel) against per-view viewSchema.groupActions (right panel) side by side.\nTry it: Click the left (+ / ◫) and right (● / ★) header buttons, or drag both tabs into one group to watch them swap.',
    },
    apiTags: ['groupActions', 'viewSchema.groupActions', 'RedDokiaGroupActionsRenderProps'],
    keywords: [
      'groupactions',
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
    stepBadge: 'STEP 10',
    shortTitle: 'Tab Right-Click Context Menus',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '탭 우클릭 커스텀 컨텍스트 메뉴 확장',
      en: 'Custom Tab Right-Click Context Menus',
    },
    summary: {
      ko: '전역 tabContextMenu(좌측 패널, append)와 개별 뷰 전용 viewSchema.tabContextMenu(우측 패널, replace)를 좌·우 2개 패널로 나란히 비교합니다.\n직접 해보기: 좌측 Global Menu 탭과 우측 Per-View Menu 탭을 각각 우클릭해 메뉴 차이를 바로 확인해 보세요.',
      en: 'Compare global tabContextMenu (left panel, append) against per-view viewSchema.tabContextMenu (right panel, replace) side by side.\nTry it: Right-click the left Global Menu tab and the right Per-View Menu tab to compare.',
    },
    apiTags: ['tabContextMenu', 'viewSchema.tabContextMenu', "mode: 'replace'", 'defaultItems'],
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
    stepBadge: 'STEP 11',
    shortTitle: 'Pinned, Dirty (●), Badges & Bulk Close',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '탭 상태 표시(고정 · 미저장 ● · 배지) & 안전한 일괄 닫기',
      en: 'Tab States (Pinned, Dirty ●, Badges) & Safe Bulk Close',
    },
    summary: {
      ko: '탭 고정(pinned), 미저장 점(dirty ●), 숫자 배지(badge)를 런타임에 제어하고, 저장된 탭만 안전하게 일괄 닫기할 수 있습니다.\n직접 해보기: Pin·Dirty·Badge를 토글한 뒤 Close Saved Tabs를 눌러 고정·미저장 탭이 보호되는지 확인해 보세요.',
      en: 'Toggle pinned tabs, unsaved dirty dots (●), and live count badges at runtime, then bulk-close only clean tabs safely.\nTry it: Toggle Pin/Dirty/Badge, then click Close Saved Tabs to see pinned and dirty tabs stay protected.',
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
    stepBadge: 'STEP 12',
    shortTitle: 'Async Close Guard (Promise Modal)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '비동기 탭 닫기 확인 모달 (Close Guard)',
      en: 'Async Tab Close Confirmation Guard',
    },
    summary: {
      ko: 'onBeforeCloseView에서 Promise<boolean>을 반환해, 저장되지 않은 탭을 닫기 직전에 커스텀 확인 모달로 가로챌 수 있습니다.\n직접 해보기: 좌측 미저장(●) 탭과 우측 일반 탭의 닫기 버튼(×)을 각각 눌러 모달 차단 여부를 비교해 보세요.',
      en: 'Return a Promise<boolean> from onBeforeCloseView to intercept unsaved tab closes with a custom confirmation modal.\nTry it: Click close (×) on the left dirty (●) tab vs. the right clean tab to compare.',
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
  // Track 4 · Controller & External Drag (Steps 13–14)
  // ============================================================================
  {
    id: 'controller-and-dynamic-views',
    folderPath: 'examples/tutorial/controller-and-dynamic-views',
    trackId: 'track4',
    stepBadge: 'STEP 13',
    shortTitle: 'External Controller & Dynamic Views',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부 컨트롤러 제어 & 동적 파라미터 탭 열기',
      en: 'External Controller & Dynamic Parameterized Tabs',
    },
    summary: {
      ko: '도킹 영역 바깥의 툴바(ref / onReady)에서 동적 탭 생성·사이드바 토글·초기화를 제어하고, 하나의 템플릿으로 파라미터가 다른 탭을 복제합니다.\n직접 해보기: 상단 외부 툴바와 좌측 Spawner의 고정 ID 재포커스(Dragon Boss) 및 동적 복제(+ Spawn)를 비교해 보세요.',
      en: 'Control dynamic tab spawning, sidebar toggles, and resets from an external toolbar (ref / onReady), and clone parameterized tabs from a shared template.\nTry it: Use the external toolbar above and compare fixed-ID focus (Dragon Boss) vs. dynamic cloning (+ Spawn) in the Spawner.',
    },
    apiTags: [
      'ref / onReady',
      'openView(id, { templateId, params })',
      'toggleEdgeBar()',
      'resetLayout()',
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
    stepBadge: 'STEP 14',
    shortTitle: 'External Palette Drag & OS File Drop',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부 위젯 팔레트 드래그 & OS 로컬 파일 드롭',
      en: 'External Widget Palette Drag & OS File Drop',
    },
    summary: {
      ko: '바깥 툴바의 위젯 칩을 포인터로 끌어 도킹(startExternalDrag)하거나, HTML5 에셋·OS 로컬 파일을 드롭(onExternalNativeDrop)해 새 탭을 엽니다.\n직접 해보기: 상단 startExternalDrag(Chart Widget)와 onExternalNativeDrop(Asset_Scene.glb 또는 PC 파일)을 각각 아래로 끌어다 놓아 보세요.',
      en: 'Dock external widgets via pointer drag (startExternalDrag) or open tabs from HTML5 chips and real OS files (onExternalNativeDrop).\nTry it: Drag the Chart Widget (startExternalDrag) and Asset_Scene.glb or a local OS file (onExternalNativeDrop) onto the workspace.',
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
  // Track 5 · Multi-Window & View Lifecycle (Steps 15–17)
  // ============================================================================
  {
    id: 'floating-and-state-keepalive',
    folderPath: 'examples/tutorial/floating-and-state-keepalive',
    trackId: 'track5',
    stepBadge: 'STEP 15',
    shortTitle: 'Floating Windows (3 Modes)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '플로팅 윈도우 — 닫기 불가 · 닫기 가능 · 에지바 3종 비교',
      en: 'Floating Windows — Non-Closable, Closable & EdgeBar Modes',
    },
    summary: {
      ko: '좌(닫기 불가 탭) · 중(닫기 가능 탭) · 우(에지바 패널) 3가지 플로팅 동작을 한 화면에서 비교합니다.\n직접 해보기: 각 패널의 Float 버튼을 눌러 닫기(×) 버튼 유무, 플랫 헤더, 에지바로 다시 도킹 버튼의 차이를 확인해 보세요.',
      en: 'Compare three floating behaviors side by side: Left (non-closable tab), Center (closable tab), and Right (EdgeBar panel).\nTry it: Click Float in each panel to compare close (×) visibility, flat EdgeBar headers, and Dock Back to EdgeBar.',
    },
    apiTags: [
      'floatView()',
      'redockFloatingGroup()',
      'closable: false',
      'originEdgeSlot',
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
    stepBadge: 'STEP 16',
    shortTitle: 'Multi-Monitor OS Pop-out Window',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '멀티 모니터 OS 창 팝아웃 & 본체 복귀',
      en: 'Multi-Monitor OS Browser Pop-out & Dock Back',
    },
    summary: {
      ko: '단일 탭이나 그룹 전체를 별도 OS 브라우저 창(window.open)으로 분리해 서브 모니터에 배치하고, 스타일과 상태를 동기화합니다.\n직접 해보기: Popout 버튼으로 새 브라우저 창을 띄운 뒤, 창을 닫거나 Dock Back 버튼을 눌러 본체로 복귀시켜 보세요.',
      en: 'Detach a tab or entire group into a native OS browser window (window.open) for multi-monitor setups with live theme and state sync.\nTry it: Click Popout to open a child window, then close it or click Dock Back to return it to the grid.',
    },
    apiTags: ['popoutView()', 'popoutGroup()', 'redockPopoutView()'],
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
    stepBadge: 'STEP 17',
    shortTitle: 'View Resize & Visibility Lifecycle',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '뷰 리사이즈 대응 & 비활성 탭 자동 일시정지',
      en: 'View Resize & Background Tab Auto-Pause',
    },
    summary: {
      ko: '패널 크기 변화(width/height · onViewResize)에 맞춰 HiDPI 캔버스를 즉시 리사이즈하고, 다른 탭에 가려지면(active: false) 애니메이션 루프를 자동 정지합니다.\n직접 해보기: 가운데 경계선을 드래그해 캔버스 리사이즈를 확인하고, Notes 탭으로 전환했다 돌아와 프레임이 이어지는지 확인해 보세요.',
      en: 'Resize HiDPI canvases immediately on width/height and onViewResize updates, and pause animation loops automatically when hidden (active: false).\nTry it: Drag the center divider to watch the canvas resize, then switch to the Notes tab and back to see frames resume.',
    },
    apiTags: [
      'onViewResize',
      'width / height',
      'active / visible',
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
  // Track 6 · Persistence, Themes & i18n (Steps 18–20)
  // ============================================================================
  {
    id: 'persistence',
    folderPath: 'examples/tutorial/persistence',
    trackId: 'track6',
    stepBadge: 'STEP 18',
    shortTitle: 'Auto-Save & JSON Snapshot Persistence',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '레이아웃 자동 저장 & JSON 스냅샷 백업·복원',
      en: 'Auto-Save Persistence & JSON Snapshot Export/Import',
    },
    summary: {
      ko: 'storageKey로 localStorage에 레이아웃을 자동 저장하고, exportLayoutJson / importLayoutJson으로 전체 배치를 JSON 문자열로 백업·복원합니다.\n직접 해보기: 탭을 옮긴 뒤 Export JSON → Reset Layout → Import JSON 순서로 눌러 배치가 정확히 복원되는지 확인해 보세요.',
      en: 'Auto-save layouts to localStorage via storageKey, and serialize or restore full workspace snapshots via exportLayoutJson / importLayoutJson.\nTry it: Rearrange tabs, then click Export JSON → Reset Layout → Import JSON to restore your exact layout.',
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
      ko: '내장 다크/라이트 테마 전환 & 브랜드 디자인 토큰',
      en: 'Built-in Dark/Light Themes & Brand Design Tokens',
    },
    summary: {
      ko: 'setTheme으로 다크·라이트 테마를 즉시 전환하고, themeTokens으로 브랜드 액센트 색상·모서리 둥글기 등 개별 CSS 토큰을 덮어씁니다.\n직접 해보기: Dark / Light 버튼을 번갈아 눌러 우측 CSS 토큰 스와치와 전체 워크벤치 색상이 즉시 바뀌는지 확인해 보세요.',
      en: 'Switch between built-in dark and light themes with setTheme, and override individual brand CSS tokens via themeTokens.\nTry it: Toggle Dark and Light Theme buttons to watch the workbench and live CSS token swatches update immediately.',
    },
    apiTags: ['setTheme()', 'themeTokens', '--rd-* tokens'],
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
      ko: '다국어 로케일 전환 & 개별 UI 문구 커스터마이징',
      en: 'Runtime Locale Switching & Custom UI Strings',
    },
    summary: {
      ko: 'setLocale로 탭 메뉴와 툴팁 언어를 런타임에 즉시 전환하고, localeStrings로 원하는 문구만 부분 커스터마이징합니다.\n직접 해보기: 좌측에서 한국어(ko)와 English(en)를 전환한 뒤 우측 탭 헤더를 우클릭하거나 닫기 버튼(×)에 마우스를 올려 비교해 보세요.',
      en: 'Switch tab menus and tooltips between Korean and English at runtime with setLocale, and override specific labels via localeStrings.\nTry it: Switch between ko and en on the left, then right-click the right tab header or hover its close button (×).',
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

export const SHOWCASE_TRACKS: CurriculumTrackMeta[] = [
  {
    id: 'showcase',
    title: {
      ko: '✨ 실전 쇼케이스',
      en: '✨ Interactive Showcases',
    },
  },
];

const RAW_SHOWCASE_STEPS: CurriculumStepDefinition[] = [
  {
    id: 'mini-canvas-editor',
    category: 'showcase',
    folderPath: 'examples/showcase/mini-canvas-editor',
    trackId: 'showcase',
    stepBadge: 'SHOWCASE 01',
    shortTitle: 'Mini Canvas Editor',
    supportedFrameworks: ['react'],
    title: {
      ko: '미니 캔버스 에디터 (편집 · 저장 · 불러오기)',
      en: 'Mini Canvas Editor (Edit · Save · Load)',
    },
    summary: {
      ko: '좌측 히스토리(Undo/Redo), 중앙 HiDPI 캔버스, 우측 인스펙터·JSON 세이브 패널을 하나의 문서 스토어로 연결한 미니 그래픽 에디터입니다.\n직접 해보기: 슬라이더로 여러 번 편집한 뒤 좌측 History에서 과거 시점으로 이동하거나, Save 후 Reset·Restore 및 .json 입출력을 테스트해 보세요.',
      en: 'A mini graphics editor connecting left History (Undo/Redo), center HiDPI canvas, and right Inspector & JSON Save panels via a single document store.\nTry it: Make several edits, time-travel in the left History panel, or test Save, Reset, Restore, and .json Export/Import.',
    },
    apiTags: [
      'HiDPI <canvas>',
      'setViewDirty()',
      'Undo / Redo History',
      'Save / Load JSON',
    ],
    keywords: [
      'showcase',
      'canvas',
      'rect',
      'rotate',
      'slider',
      'color',
      'inspector',
      'transform',
      '쇼케이스',
      '캔버스',
      '회전',
      '슬라이더',
      '컬러피커',
    ],
  },
  {
    id: 'markdown-note-ide',
    category: 'showcase',
    folderPath: 'examples/showcase/markdown-note-ide',
    trackId: 'showcase',
    stepBadge: 'SHOWCASE 02',
    shortTitle: 'Markdown Note IDE',
    supportedFrameworks: ['react'],
    title: {
      ko: '멀티 탭 마크다운 노트 IDE (편집 · 라이브 프리뷰)',
      en: 'Multi-Tab Markdown Note IDE (Edit · Live Preview)',
    },
    summary: {
      ko: '각 마크다운 문서 탭 내부에 소스·라이브 프리뷰 토글(Split/Source)과 직접 파일 저장(Save)을 통합하고, 상단 File 메뉴로 외부 .md 열기·새 탭 생성(openView)을 처리합니다.\n직접 해보기: 우측 상단 Split/Source 버튼으로 프리뷰를 토글하거나, File → Open Note (.md)...로 로컬 파일을 열어 편집·저장해 보세요.',
      en: 'Each Markdown tab embeds its own Split/Source live preview toggle and direct Save button, with TopBar File actions for opening external .md files and spawning dynamic tabs.\nTry it: Toggle Split/Source inside a tab, or open a local .md file from File → Open Note (.md)... and save directly.',
    },
    apiTags: [
      'openView() Template',
      'setViewDirty()',
      'topBar.menus',
      'Split Editor | Preview',
    ],
    keywords: [
      'showcase',
      'markdown',
      'note',
      'ide',
      'preview',
      'multi-tab',
      '쇼케이스',
      '마크다운',
      '노트',
      '프리뷰',
    ],
  },
];

export const TUTORIAL_STEPS: CurriculumStepItem[] = RAW_CURRICULUM_STEPS.map(
  (def, idx) => defineCurriculumStep(def, idx)
);

export const SHOWCASE_STEPS: CurriculumStepItem[] = RAW_SHOWCASE_STEPS.map(
  (def, idx) => defineCurriculumStep(def, idx)
);

export const CURRICULUM_STEPS: CurriculumStepItem[] = [
  ...TUTORIAL_STEPS,
  ...SHOWCASE_STEPS,
];
