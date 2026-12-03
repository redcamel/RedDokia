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
    '../showcase/*/*.{ts,css}',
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
      ko: '🛠️ Track 2 · 워크벤치 쉘 & 플로팅·팝아웃',
      en: '🛠️ Track 2 · Workbench Shell, Floating & Pop-out',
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
      ko: '🎨 Track 4 · 테마 · 다국어 & 영속성',
      en: '🎨 Track 4 · Themes, i18n & Persistence',
    },
  },
  {
    id: 'track5',
    title: {
      ko: '🎛️ Track 5 · 외부 컨트롤러 · 외부 드래그 & 리사이즈 연동',
      en: '🎛️ Track 5 · External Controller, External Drag & Resize',
    },
  },
];

const RAW_CURRICULUM_STEPS: CurriculumStepDefinition[] = [
  // Track 1 · Core Layout & Size Constraints (Steps 01–06)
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
      ko: '한 그룹 안에 여러 탭을 묶어 배치하고, 초기 선택 탭(activeViewId), 내장 아이콘(RedDokiaIcons), 닫기 방지(closable: false)를 설정합니다.\n직접 해보기: 탭을 클릭해 전환하고, 닫기 버튼(×)이 없는 닫기 방지 탭(closable: false)과 일반 탭의 차이를 확인해 보세요.',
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
      ko: '좌우 배치(row, 기본값)와 위아래 배치(col)를 중첩해 복합 중첩 분할 레이아웃을 선언합니다.\n직접 해보기: 아무 경계선이나 드래그해 비율을 바꾼 뒤, 경계선을 더블클릭해 50:50으로 균등 정렬해 보세요.',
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
      ko: 'showHeader: false로 탭 바를 숨기고, locked: true로 외부 탭 드롭·분할·닫기를 차단해 고정 프리뷰 영역을 보호합니다.\n직접 해보기: 좌측 탭을 우측 프리뷰 위로 끌어 드롭이 차단되는지 확인하고, 우측 패널의 Show/Hide Header · Unlock/Lock Group 버튼으로 상태 변화를 실시간 확인해 보세요.',
      en: 'Hide tab bars with showHeader: false and block incoming drops or accidental closes with locked: true.\nTry it: Drag the left tab over the right preview to see drops blocked, then use the right panel buttons to toggle showHeader and locked live.',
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

  // Track 2 · Workbench Shell (Steps 07–09)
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
  {
    id: 'floating-and-state-keepalive',
    folderPath: 'examples/tutorial/floating-and-state-keepalive',
    trackId: 'track2',
    stepBadge: 'STEP 09',
    shortTitle: 'Floating, OS Pop-out & Keep-Alive',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '플로팅 & OS 팝아웃 — 상태 보존 · 커스텀 파비콘 · 3종 모드 비교',
      en: 'Floating & OS Pop-out — Keep-Alive, Custom Favicon & 3 Modes',
    },
    summary: {
      ko: '좌(닫기 불가 탭) · 중(닫기 가능 미저장 탭) · 우(에지바 패널) 3가지 창 분리 동작과 OS 팝아웃(popoutFavicon · isPopout) 및 Zero-Unmount 상태 보존을 한 화면에서 비교합니다.\n직접 해보기: 각 패널의 Float 버튼 또는 탭 우클릭 → Pop-out으로 분리한 뒤 카운터 상태 보존, 닫기(×) 정책, 커스텀 팝업 파비콘, 에지바 복귀를 확인해 보세요.',
      en: 'Compare three detach behaviors (Non-Closable, Closable Dirty, EdgeBar) across in-app floating windows and native OS pop-outs (popoutFavicon · isPopout) with Zero-Unmount keep-alive.\nTry it: Click Float or right-click a tab → Pop-out to verify counter preservation, close (×) rules, custom pop-out favicon, and EdgeBar dock-back.',
    },
    apiTags: [
      'floatView()',
      'popoutView()',
      'popoutFavicon',
      'isFloating / isPopout',
      'redockFloatingGroup()',
    ],
    keywords: [
      'floating',
      'floatview',
      'popout',
      'popoutview',
      'popoutfavicon',
      'window.open',
      'multi-monitor',
      'tear-off',
      'zero-unmount',
      'keep-alive',
      '플로팅',
      '팝아웃',
      '멀티모니터',
      '상태보존',
    ],
  },

  // Track 3 · Tab & Group Interactions (Steps 10–13)
  {
    id: 'group-header-actions',
    folderPath: 'examples/tutorial/group-header-actions',
    trackId: 'track3',
    stepBadge: 'STEP 10',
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
    stepBadge: 'STEP 11',
    shortTitle: 'Tab Right-Click Context Menus',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '탭 우클릭 컨텍스트 메뉴 — 전역 & 뷰별 오버라이드',
      en: 'Tab Right-Click Context Menus — Global & Per-View Override',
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
    stepBadge: 'STEP 12',
    shortTitle: 'Pinned, Dirty (●), Badges & Bulk Close',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '탭 상태 표시(고정 · 미저장 ● · 배지) & 안전한 일괄 닫기',
      en: 'Tab States (Pinned, Dirty ●, Badges) & Safe Bulk Close',
    },
    summary: {
      ko: '탭 고정(pinned), 미저장 점(dirty ●), 숫자 배지(badge) 3가지 상태를 3개 패널로 한눈에 비교합니다.\n직접 해보기: 각 패널의 토글 버튼을 눌러 보거나, 탭을 한 그룹으로 합친 뒤 우클릭 기본 컨텍스트 메뉴로 Pin·일괄 닫기 보호를 확인해 보세요.',
      en: 'Compare three tab states — pinned, dirty (●), and live badge — across three panels at a glance.\nTry it: Click each panel’s toggle button, or drag tabs into one group and right-click a tab header to test Pin and Close Saved protection.',
    },
    apiTags: ['pinned: true', 'dirty: true', 'badge', 'togglePinView()'],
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
    stepBadge: 'STEP 13',
    shortTitle: 'Close Guard — Global & Per-View',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '탭 닫기 가드 (Close Guard) — 전역 & 뷰별 오버라이드',
      en: 'Tab Close Guard — Global & Per-View Override',
    },
    summary: {
      ko: '동일한 미저장(●) 상태의 좌·우 탭에서 전역 onBeforeCloseView(좌측, 비동기 모달)와 개별 뷰 전용 viewSchema.onBeforeClose(우측)를 나란히 비교합니다.\n직접 해보기: 좌측 Global Guard 탭(●)과 우측 Per-View Guard 탭(●)의 닫기 버튼(×)을 각각 눌러 전역 모달 vs 뷰별 가드 동작을 비교해 보세요.',
      en: 'Compare global onBeforeCloseView (left, async modal) against per-view viewSchema.onBeforeClose (right) on two dirty (●) tabs side by side.\nTry it: Click close (×) on the left Global Guard tab (●) and the right Per-View Guard tab (●) to compare both guards.',
    },
    apiTags: ['onBeforeCloseView', 'viewSchema.onBeforeClose', 'Promise<boolean>'],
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

  // Track 4 · Themes, i18n & Persistence (Steps 14–16)
  {
    id: 'themes-and-tokens',
    folderPath: 'examples/tutorial/themes-and-tokens',
    trackId: 'track4',
    stepBadge: 'STEP 14',
    shortTitle: 'Built-in & Custom Themes + Tokens',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '내장·커스텀 테마 등록 (themes) & 디자인 토큰 우선순위',
      en: 'Built-in & Custom Themes (themes) & Design Token Cascade',
    },
    summary: {
      ko: 'themes로 dark·light 베이스를 상속하는 커스텀 테마(ocean, warmPaper)와 내장 테마별 브랜드 컬러를 등록하고, panelShape(rounded | sharp)로 패널 모서리 스타일을 실시간 전환합니다.\n직접 해보기: 좌측에서 Dark · Light · Ocean · Warm Paper 테마와 Rounded · Sharp 패널 형태를 번갈아 눌러 색상 팔레트와 모서리 변화를 확인해 보세요.',
      en: 'Register custom themes inheriting dark/light bases (ocean, warmPaper) via themes, override shared themeTokens, and toggle panel corner shape (rounded | sharp) live via panelShape.\nTry it: Switch between Dark, Light, Ocean, and Warm Paper themes and toggle Rounded / Sharp on the left.',
    },
    apiTags: ['themes', 'themeTokens', 'panelShape', 'setTheme()', 'setPanelShape()'],
    keywords: [
      'theme',
      'dark',
      'light',
      'customtheme',
      'token',
      'panelshape',
      'rounded',
      'sharp',
      '테마',
      '디자인토큰',
      '패널모양',
    ],
  },
  {
    id: 'i18n-and-locale',
    folderPath: 'examples/tutorial/i18n-and-locale',
    trackId: 'track4',
    stepBadge: 'STEP 15',
    shortTitle: 'Runtime i18n & Locale Strings',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '다국어 로케일 전환 & 개별 UI 문구 커스터마이징',
      en: 'Runtime Locale Switching & Custom UI Strings',
    },
    summary: {
      ko: '우측 언어 선택 패널에서 setLocale로 한국어(ko)·English(en)·日本語(ja)를 전환하면 좌측 콘텐츠·탭 제목·내장 우클릭 메뉴·언어별 localeStrings 툴팁이 즉시 동기화됩니다.\n직접 해보기: 우측 패널에서 언어를 전환해 좌측 콘텐츠와 탭 제목 변화를 확인한 뒤, 탭 헤더를 우클릭하거나 닫기 버튼(×)에 마우스를 올려 보세요.',
      en: 'Switch between Korean (ko), English (en), and Japanese (ja) from the right selector panel via setLocale to update the left content, tab titles, built-in context menus, and per-locale localeStrings tooltips immediately.\nTry it: Switch languages on the right, then right-click a tab header or hover the close button (×).',
    },
    apiTags: ['locale', 'setLocale()', 'getLocale()', 'localeStrings'],
    keywords: [
      'locale',
      'i18n',
      'localestrings',
      'korean',
      'english',
      'japanese',
      'ja',
      '다국어',
      '일본어',
      '로케일',
    ],
  },
  {
    id: 'persistence',
    folderPath: 'examples/tutorial/persistence',
    trackId: 'track4',
    stepBadge: 'STEP 16',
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

  // Track 5 · External Resize, Controller & Drag-and-Drop (Steps 17–20)
  {
    id: 'view-resize-and-geometry',
    folderPath: 'examples/tutorial/view-resize-and-geometry',
    trackId: 'track5',
    stepBadge: 'STEP 17',
    shortTitle: 'External Resize Events (onViewResize)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부 리사이즈 이벤트 감지 (onViewResize) & 뷰 지오메트리',
      en: 'External Resize Detection (onViewResize) & View Geometry',
    },
    summary: {
      ko: 'RedDokia 외부 호스트에서 onViewResize 콜백으로 변경된 뷰의 크기·좌표·DOM(element)을 프레임당 1회 viewId 키 객체로 받아 외부 UI나 차트·렌더러를 동기화합니다.\n직접 해보기: 가운데 경계선을 드래그해 상단 외부 호스트의 onViewResize 객체와 내부 반응형 뷰포트·Geometry Monitor가 함께 갱신되는 모습을 확인해 보세요.',
      en: 'Receive batched view size, coordinates, and host DOM (element) outside RedDokia via onViewResize (once per frame, keyed by viewId) to synchronize external UIs, charts, or renderers.\nTry it: Drag the center divider to watch the external host onViewResize payload update alongside the Responsive Viewport and Geometry Monitor.',
    },
    apiTags: [
      'onViewResize',
      'evt.element',
      'width / height',
      'geometry.viewRects',
    ],
    keywords: [
      'resize',
      'onviewresize',
      'geometry',
      'viewport',
      'visibility',
      'breakpoint',
      '리사이즈',
      '지오메트리',
      '가시성',
    ],
  },
  {
    id: 'controller-and-dynamic-views',
    folderPath: 'examples/tutorial/controller-and-dynamic-views',
    trackId: 'track5',
    stepBadge: 'STEP 18',
    shortTitle: 'External Control Commands',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부에서 RedDokia 제어 — 탭 열기 · 사이드바 토글 · 초기화',
      en: 'Controlling RedDokia from Outside — Spawn Tabs, Toggle Sidebar & Reset',
    },
    summary: {
      ko: 'RedDokia 바깥의 호스트 UI에서 컨트롤러(ref / onReady)로 내부에 명령을 내려 동적 파라미터 탭을 열거나 사이드바·레이아웃을 제어합니다.\n직접 해보기: 상단 외부 툴바의 + Spawn Tab, Toggle Sidebar, Reset 버튼을 눌러 RedDokia 내부가 즉시 반응하는 모습을 확인해 보세요.',
      en: 'Issue commands into RedDokia from an external host toolbar (ref / onReady) to spawn parameterized tabs, toggle sidebars, or reset the layout.\nTry it: Click + Spawn Tab, Toggle Sidebar, and Reset in the external toolbar above to drive the workspace from outside.',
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
      'command',
      'dynamic',
      'templateid',
      'params',
      'openview',
      'toggleedgebar',
      'resetlayout',
      '외부제어',
      '명령',
      '동적탭',
    ],
  },
  {
    id: 'native-file-drop',
    folderPath: 'examples/tutorial/native-file-drop',
    trackId: 'track5',
    stepBadge: 'STEP 19',
    shortTitle: 'OS Local File Drop & Preview',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: 'OS 로컬 파일 드롭 & 미리보기 (onExternalNativeDrop)',
      en: 'OS Local File Drop & Live Preview (onExternalNativeDrop)',
    },
    summary: {
      ko: 'onExternalNativeDrop 콜백으로 OS 파일 탐색기에서 끌어온 로컬 파일을 원하는 도킹 존에 새 탭으로 열고, 이미지·텍스트 파일의 실제 내용을 미리보기로 표시합니다.\n직접 해보기: PC의 이미지(.png/.jpg)나 텍스트·JSON·마크다운 파일을 아래 워크스페이스로 끌어다 놓아 보세요.',
      en: 'Drop real local files from your OS file explorer via onExternalNativeDrop to open docked tabs with automatic image and text previews.\nTry it: Drag any local image (.png/.jpg) or text/JSON/Markdown file from your OS explorer onto the workspace below.',
    },
    apiTags: ['onExternalNativeDrop', 'files', 'templateId', 'params'],
    keywords: [
      'drop',
      'file',
      'os',
      'native',
      'preview',
      'onexternalnativedrop',
      '파일드롭',
      '로컬파일',
      '미리보기',
    ],
  },
  {
    id: 'external-drag-and-drop',
    folderPath: 'examples/tutorial/external-drag-and-drop',
    trackId: 'track5',
    stepBadge: 'STEP 20',
    shortTitle: 'External Palette Drag (startExternalDrag)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부 위젯 팔레트 포인터 드래그 (startExternalDrag)',
      en: 'External Widget Palette Pointer Drag (startExternalDrag)',
    },
    summary: {
      ko: 'RedDokia 바깥의 앱 UI 칩에서 startExternalDrag()를 호출해, 내부 탭 드래그와 동일한 실시간 도킹 존 프리뷰로 원하는 위치에 새 탭을 도킹합니다.\n직접 해보기: 상단 Chart Widget 칩을 누른 채 아래 워크스페이스의 상·하·좌·우·중앙 도킹 존에 끌어다 놓아 보세요.',
      en: 'Call startExternalDrag() from an external widget palette to dock new tabs into any zone with RedDokia’s live docking ghost and zone guides.\nTry it: Press and drag the Chart Widget chip above onto any edge or center docking zone below.',
    },
    apiTags: ['startExternalDrag()', 'templateId', 'params'],
    keywords: [
      'drag',
      'external',
      'palette',
      'widget',
      'pointer',
      'dnd',
      'startexternaldrag',
      '외부드래그',
      '팔레트',
      '위젯',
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
      'updateView(id, { dirty })',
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
      'updateView(id, { dirty })',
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
  {
    id: 'redgpu-webgpu-studio',
    category: 'showcase',
    folderPath: 'examples/showcase/redgpu-webgpu-studio',
    trackId: 'showcase',
    stepBadge: 'SHOWCASE 03',
    shortTitle: 'Simple 3D Studio - RedGPU',
    supportedFrameworks: ['react'],
    title: {
      ko: 'Simple 3D Studio - RedGPU (플로팅 · OS 팝아웃 Zero-Unmount)',
      en: 'Simple 3D Studio - RedGPU (Floating · OS Pop-out Zero-Unmount)',
    },
    summary: {
      ko: '실제 RedGPU WebGPU 3D 렌더링 엔진(View3D · OrbitController · PhongMaterial · DirectionalLight)을 도킹 워크벤치에 탑재하고, 인앱 플로팅(floatView)과 네이티브 OS 팝아웃(popoutView) 전환 시에도 WebGPU 컨텍스트가 단 1회의 언마운트 없이(0 Unmounts) 유지됨을 검증합니다.',
      en: 'Integrates the real RedGPU WebGPU 3D rendering engine (View3D · OrbitController · PhongMaterial · DirectionalLight) and proves 100% Zero-Unmount WebGPU context survival across In-App Floating (floatView) and Native OS Pop-out (popoutView) windows.',
    },
    apiTags: [
      'RedGPU WebGPU 3D',
      'floatView() 0 Unmounts',
      'popoutView() OS Window',
      'OrbitController Bridge',
    ],
    keywords: [
      'showcase',
      'redgpu',
      'webgpu',
      '3d',
      'viewport',
      'popout',
      'floating',
      'zero-unmount',
      '쇼케이스',
      '웹지피유',
      '팝아웃',
      '플로팅',
    ],
  },
  {
    id: 'threejs-3d-studio',
    category: 'showcase',
    folderPath: 'examples/showcase/threejs-3d-studio',
    trackId: 'showcase',
    stepBadge: 'SHOWCASE 04',
    shortTitle: 'Simple 3D Studio - Three.js',
    supportedFrameworks: ['react'],
    title: {
      ko: 'Simple 3D Studio - Three.js (플로팅 · OS 팝아웃 Zero-Unmount)',
      en: 'Simple 3D Studio - Three.js (Floating · OS Pop-out Zero-Unmount)',
    },
    summary: {
      ko: 'Three.js WebGL2 3D 렌더링 엔진(WebGLRenderer · OrbitControls · UnrealBloomPass · MeshStandardMaterial)을 RedGPU 스튜디오와 동일한 1:1 레이아웃에 탑재하여, 인앱 플로팅(floatView)과 네이티브 OS 팝아웃(popoutView) 전환 시 0 Unmounts 상태 보존을 비교·검증합니다.',
      en: 'Integrates Three.js WebGL2 (WebGLRenderer · OrbitControls · UnrealBloomPass · MeshStandardMaterial) into the exact 1:1 studio layout as the RedGPU showcase, proving 100% Zero-Unmount across In-App Floating (floatView) and Native OS Pop-out (popoutView) windows.',
    },
    apiTags: [
      'Three.js WebGL2 3D',
      'UnrealBloomPass',
      'floatView() 0 Unmounts',
      'popoutView() OS Window',
    ],
    keywords: [
      'showcase',
      'threejs',
      'three.js',
      'webgl',
      '3d',
      'viewport',
      'popout',
      'floating',
      'zero-unmount',
      '쇼케이스',
      '쓰리제이에스',
      '팝아웃',
      '플로팅',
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
