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
  'step03-size-constraints': { showEdgeBars: true },
  'step05-sidebars-and-drawers': {
    showEdgeBars: true,
    edgeDrawerSlots: ['right-top'],
  },
  'step15-persistence-and-history': {
    storageKey: 'reddokia-tutorial-step15',
    storageVersion: 'v1',
  },
  'step16-responsive-and-resize': {
    showEdgeBars: true,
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
    return fileName !== 'viewsSchema.ts' && fileName !== indexFile;
  });

  const [layoutSchemaTs, viewsSchemaTs, indexRaw, ...panelRaws] =
    await Promise.all([
      loadRaw(`${prefix}/layoutSchema.ts`),
      loadRaw(`${fwPrefix}/viewsSchema.ts`),
      loadRaw(`${fwPrefix}/${indexFile}`),
      ...panelKeys.map((k) => loadRaw(k)),
    ]);

  const extraEntries = panelKeys.map((key, idx) => {
    const fileName = key.slice(fwPrefix.length + 1);
    const baseId = fileName.replace(/\.[^.]+$/, '');
    const orderIdx = viewsSchemaTs.lastIndexOf(baseId);
    return {
      label: fileName,
      code: (panelRaws[idx] || '').replace(/\.\.\/\.\.\//g, '../'),
      orderIdx: orderIdx >= 0 ? orderIdx : 999999 + idx,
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
  def: CurriculumStepDefinition
): CurriculumStepItem {
  return {
    ...def,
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
  // Track 1 · Core Layout & Size Constraints (Steps 01–04)
  // ============================================================================
  {
    id: 'step01-quickstart',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step01-quickstart',
    trackId: 'track1',
    stepBadge: 'STEP 01',
    shortTitle: 'Hello World (Quickstart)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: 'Hello World — 첫 워크스페이스 띄우기',
      en: 'Hello World — Your First Workspace',
    },
    summary: {
      ko: '일반 컴포넌트 2개를 등록하고 { left, center }로 배치하는 가장 단순한 Hello World 예제입니다.',
      en: 'The simplest Hello World: register 2 plain components and place them in { left, center }.',
    },
    apiTags: ['RedDokia', 'views', '{ left, center }'],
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
    id: 'step02-split-grid',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step02-split-grid',
    trackId: 'track1',
    stepBadge: 'STEP 02',
    shortTitle: '2×2 Split Grid & Center (+) Resize',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '다중 분할 그리드 — 상·하 분할과 정중앙 십자(+) 동시 리사이즈',
      en: 'Multi-Split Grid — 2×2 Layout & Center (+) 4-Way Resize',
    },
    summary: {
      ko: '{ left, leftBottom, right, rightBottom } 선언만으로 2×2 4분할 화면을 구성하고, 정중앙 십자(+) 교차점 드래그로 4개 패널을 동시에 조절하거나 구분선 더블클릭으로 50:50 균등 분할합니다.',
      en: 'Declare { left, leftBottom, right, rightBottom } to form a 2×2 grid, drag the center (+) intersection to resize all 4 panes at once, or double-click any divider to equalize sizes.',
    },
    apiTags: ['left', 'leftBottom', 'right', 'rightBottom'],
    keywords: [
      'split',
      'grid',
      'quad',
      'equalize',
      'corner',
      'intersection',
      '분할',
      '그리드',
      '균등',
    ],
  },
  {
    id: 'step03-size-constraints',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step03-size-constraints',
    trackId: 'track1',
    stepBadge: 'STEP 03',
    shortTitle: 'Fixed Width, Min/Max & Snap',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '크기 제약 — 고정 폭(fixed) · 최소/최대 크기(minSize/maxSize) · 밀어서 접기(snap)',
      en: 'Size Constraints — Fixed Width, Min/Max Bounds & Snap Collapse',
    },
    summary: {
      ko: '슬롯에 옵션 객체를 전달해 창 크기가 바뀌어도 좌측 사이드바 폭(fixed: true)을 유지하고, 최소·최대 크기(minSize/maxSize)와 끝까지 밀어 접기(snap: true)를 설정합니다.',
      en: 'Pass a slot options object to keep sidebar width fixed on window resize (fixed: true), enforce minSize/maxSize bounds, and auto-collapse when dragged shut (snap: true).',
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
    id: 'step04-center-and-kiosk',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step04-center-and-kiosk',
    trackId: 'track1',
    stepBadge: 'STEP 04',
    shortTitle: 'Empty Center & Headerless Kiosk',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '그룹 보호 옵션 — 빈 에디터 화면(renderEmptyCenter) & 헤더리스 잠금 패널',
      en: 'Protected Groups — Empty Center Screen & Headerless Locked Kiosk',
    },
    summary: {
      ko: '모든 탭을 닫아도 사라지지 않는 중앙 영역(renderEmptyCenter)과, 탭 바를 숨기고(showHeader: false) 외부 탭 병합·분할을 차단(locked: true)한 고정 뷰포트를 비교합니다.',
      en: 'Compare the protected center workspace (renderEmptyCenter when all tabs close) with a headerless, drop-locked preview pane (showHeader: false, locked: true).',
    },
    apiTags: ['renderEmptyCenter', 'showHeader: false', 'locked: true'],
    keywords: [
      'center',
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
  // Track 2 · Workbench Shell, Sidebars & Presets (Steps 05–07)
  // ============================================================================
  {
    id: 'step05-sidebars-and-drawers',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step05-sidebars-and-drawers',
    trackId: 'track2',
    stepBadge: 'STEP 05',
    shortTitle: 'EdgeBar Sidebars & Slide-Over Drawers',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외곽 사이드바 토글 바(EdgeBar) & 오버레이 서랍(Slide-Over Drawer)',
      en: 'EdgeBar Sidebars & Slide-Over Overlay Drawers',
    },
    summary: {
      ko: 'showEdgeBars로 좌·우·하단 사이드바 아이콘 바를 활성화하고, edgeDrawerSlots에 지정한 슬롯을 중앙 에디터 폭 변화 없이 부드럽게 열리는 오버레이 서랍으로 전환합니다.',
      en: 'Enable peripheral EdgeBar icon rails with showEdgeBars, and list slots in edgeDrawerSlots to slide over the center workspace without shrinking it.',
    },
    apiTags: [
      'showEdgeBars',
      'edgeDrawerSlots',
      'toggleEdgeSlot()',
      'toggleEdgeSlotDrawer()',
    ],
    keywords: [
      'edgeslot',
      'sidebar',
      'drawer',
      'slide-over',
      'overlay',
      'bottom',
      '사이드바',
      '드로어',
    ],
  },
  {
    id: 'step06-shell-bars',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step06-shell-bars',
    trackId: 'track2',
    stepBadge: 'STEP 06',
    shortTitle: 'TopBar, StatusBar & Custom Slots',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '상단바(TopBar) · 상태바(StatusBar) & 우측 커스텀 액션 슬롯',
      en: 'TopBar, StatusBar & Custom Right Action Slots',
    },
    summary: {
      ko: '내장 TopBar와 StatusBar를 켜면 View/Layout 메뉴와 테마 컨트롤이 자동 제공되며, renderTopBarRight / renderStatusBarRight로 앱 고유 버튼과 상태 배지를 주입합니다.',
      en: 'Enable built-in TopBar and StatusBar menus, and inject custom host buttons or telemetry badges via renderTopBarRight & renderStatusBarRight.',
    },
    apiTags: [
      'showTopBar',
      'showStatusBar',
      'renderTopBarRight',
      'renderStatusBarRight',
    ],
    keywords: ['topbar', 'statusbar', 'shell', 'chrome', '상단바', '상태바'],
  },
  {
    id: 'step07-presets-and-commands',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step07-presets-and-commands',
    trackId: 'track2',
    stepBadge: 'STEP 07',
    shortTitle: 'Layout Presets & Command Palette',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '레이아웃 프리셋 원클릭 전환 & 커맨드 팔레트(Ctrl+K)',
      en: 'Workspace Layout Presets & Command Palette (Ctrl+K)',
    },
    summary: {
      ko: 'presets와 commands 배열을 전달하면 상단 Layout 메뉴와 Ctrl+K 팔레트에 자동 통합되어, 코딩·디버깅·집중 모드 레이아웃 전환과 커스텀 명령 실행을 즉시 제공합니다.',
      en: 'Pass presets and commands to integrate one-click workspace switching and custom actions into the Layout menu and Ctrl+K Command Palette.',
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
  // Track 3 · Tab Lifecycle, Close Guard & Custom Chrome (Steps 08–11)
  // ============================================================================
  {
    id: 'step08-preview-and-rename',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step08-preview-and-rename',
    trackId: 'track3',
    stepBadge: 'STEP 08',
    shortTitle: 'Preview Tabs & Inline Rename (F2)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '이탤릭 프리뷰 탭(preview) 승격 & 인라인 탭 이름 변경(F2 / onRenameView)',
      en: 'Italic Preview Tab Promotion & Inline Tab Rename (F2)',
    },
    summary: {
      ko: '파일 탐색 시 탭이 쌓이지 않도록 preview: true 탭이 단일 슬롯을 재사용하다가 더블클릭 시 일반 탭으로 승격되며, renamable: true 탭은 F2 키로 이름을 인라인 편집합니다.',
      en: 'preview: true tabs reuse a single italic slot until promoted on double-click, while renamable: true tabs support inline title editing via F2 and onRenameView.',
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
    id: 'step09-tab-states-and-bulk-close',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step09-tab-states-and-bulk-close',
    trackId: 'track3',
    stepBadge: 'STEP 09',
    shortTitle: 'Pinned, Dirty (●), Badges & Bulk Close',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '고정 탭(pinned) · 미저장 도트(dirty ●) · 실시간 배지(badge) & 일괄 닫기',
      en: 'Pinned Tabs, Dirty Dot (●), Live Badges & Bulk Close',
    },
    summary: {
      ko: '고정 탭(pinned), 미저장 표시(dirty ●), 카운트 배지(badge)를 실시간으로 변경하고, 저장된 탭만 닫기(closeSavedViews) 호출 시 고정·미저장 탭이 자동 보호되는 동작을 확인합니다.',
      en: 'Toggle pinned tabs, unsaved dirty dots (●), and live badges at runtime, and run closeSavedViews() while automatically protecting pinned and dirty tabs.',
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
    id: 'step10-close-guard',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step10-close-guard',
    trackId: 'track3',
    stepBadge: 'STEP 10',
    shortTitle: 'Async Close Guard (Promise Modal)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '비동기 탭 닫기 보호 모달 (onBeforeCloseView Promise 인터셉터)',
      en: 'Async Tab Close Guard (onBeforeCloseView Promise Interceptor)',
    },
    summary: {
      ko: '미저장(dirty: true) 탭을 닫으려 할 때 onBeforeCloseView에서 Promise<boolean>을 반환하여 커스텀 확인 모달로 닫기를 보류·취소하거나 승인합니다.',
      en: 'Intercept tab close requests on dirty tabs by returning a Promise<boolean> from onBeforeCloseView to show a custom confirmation modal.',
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
    id: 'step11-custom-tab-and-menus',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step11-custom-tab-and-menus',
    trackId: 'track3',
    stepBadge: 'STEP 11',
    shortTitle: 'Custom Tab Chrome & Context Menus',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '커스텀 탭 렌더러(renderTab) · 그룹 헤더 버튼 & 우클릭 메뉴 확장',
      en: 'Custom Tab Renderer (renderTab), Header Actions & Context Menus',
    },
    summary: {
      ko: 'renderTab으로 기본 탭에 상태 도트·지연시간 배지를 합성하고, 그룹 헤더 우측의 단일 탭 복제 분할(onDuplicateView)·커스텀 버튼(renderGroupHeaderActions) 및 탭 우클릭 메뉴(getTabContextMenuItems)를 확장합니다.',
      en: 'Compose status dots and latency pills around defaultTab via renderTab, customize single-tab split cloning (onDuplicateView) & per-group header buttons, and extend right-click menus.',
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
  // Track 4 · External Control, Multi-Window & Persistence (Steps 12–16)
  // ============================================================================
  {
    id: 'step12-controller-and-dynamic-views',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step12-controller-and-dynamic-views',
    trackId: 'track4',
    stepBadge: 'STEP 12',
    shortTitle: 'External Controller & Dynamic Views',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부 툴바 제어(ref / onReady) & 런타임 동적 파라미터 탭 생성(params)',
      en: 'External Host Control (ref / onReady) & Runtime Dynamic Views',
    },
    summary: {
      ko: '실무에서 가장 많이 쓰는 패턴입니다. ref / onReady 컨트롤러로 외부 헤더에서 포커스 이동·활성 그룹 분할(splitActiveGroup)·인접 그룹 탭 이동(moveActiveViewToAdjacentGroup)·Zen 최대화를 제어하고, templateId와 params로 동적 탭을 생성합니다.',
      en: 'Drive spatial focus, active group split (splitActiveGroup), adjacent tab move (moveActiveViewToAdjacentGroup), and Zen maximize from an external toolbar, and spawn parameterized tabs via templateId + params.',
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
    id: 'step13-floating-and-state-keepalive',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step13-floating-and-state-keepalive',
    trackId: 'track4',
    stepBadge: 'STEP 13',
    shortTitle: 'Floating Windows & State Keep-Alive',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '플로팅 윈도우(Tear-Off) 분리 & 이동 시 컴포넌트 상태 100% 보존',
      en: 'Tear-Off Floating Windows & 100% Component State Preservation',
    },
    summary: {
      ko: 'eagerMount: true로 백그라운드 탭까지 초기 즉시 마운트하고, floatView() 호출이나 Alt+드래그로 탭을 플로팅 창으로 분리·접기(Roll-up)·재도킹해도 컴포넌트가 언마운트되지 않아 상태가 100% 그대로 유지됩니다.',
      en: 'Mount background tabs eagerly on startup (eagerMount: true), and detach tabs into floating windows (floatView or Alt+Drag) and re-dock them without ever unmounting or losing live component state.',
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
    id: 'step14-popout-window',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step14-popout-window',
    trackId: 'track4',
    stepBadge: 'STEP 14',
    shortTitle: 'Multi-Monitor OS Pop-out Window',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '멀티 모니터 OS 브라우저 창 팝아웃 (popoutView · popoutGroup · 본체 복귀)',
      en: 'Multi-Monitor OS Browser Pop-out (popoutView & dockBackPopoutView)',
    },
    summary: {
      ko: '단일 탭 또는 그룹 전체를 네이티브 OS 브라우저 창(window.open)으로 분리해 서브 모니터에 배치하며, 테마 스타일시트가 실시간 동기화되고 언제든 본체로 복귀시킬 수 있습니다.',
      en: 'Detach single tabs or groups into native OS browser windows for multi-monitor workflows with live stylesheet sync and instant recall.',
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
    id: 'step15-persistence-and-history',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step15-persistence-and-history',
    trackId: 'track4',
    stepBadge: 'STEP 15',
    shortTitle: 'Auto-Save, JSON Snapshot & Undo (Alt+Z)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '자동 저장(storageKey) · JSON 스냅샷 직렬화 & 레이아웃 실행 취소(Alt+Z)',
      en: 'Auto Persistence (storageKey), JSON Snapshot & Layout Undo (Alt+Z)',
    },
    summary: {
      ko: 'storageKey 자동 localStorage 영속화, 클라우드 저장을 위한 무손실 JSON 직렬화(exportLayoutJson / importLayoutJson), 그리고 Alt+Z 실행 취소(undoLayout / redoLayout)를 한곳에서 다룹니다.',
      en: 'Combine automatic localStorage persistence (storageKey), lossless JSON export/import for cloud profiles, and Alt+Z layout Undo/Redo history.',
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
    id: 'step16-responsive-and-resize',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step16-responsive-and-resize',
    trackId: 'track4',
    stepBadge: 'STEP 16',
    shortTitle: 'Responsive Collapse & Live Resize',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '반응형 사이드바 자동 접힘(responsiveCollapse) & 실시간 리사이즈 콜백(onViewResize)',
      en: 'Responsive Auto-Collapse & Real-Time Resize Callback (onViewResize)',
    },
    summary: {
      ko: '커스텀 브레이크포인트({ rightCollapseWidth: 920, leftCollapseWidth: 680 })에 따라 우측 → 좌측 순서로 사이드바를 자동 접어 중앙 영역을 확보하고, 구분선 드래그 시 onViewResize로 실시간 픽셀 크기를 수신합니다.',
      en: 'Automatically fold sidebars at custom pixel breakpoints ({ rightCollapseWidth, leftCollapseWidth }) and stream live pixel dimensions during divider drags via onViewResize.',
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
    id: 'step17-themes-and-i18n',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step17-themes-and-i18n',
    trackId: 'track4',
    stepBadge: 'STEP 17',
    shortTitle: 'Themes, Brand Tokens & i18n',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '내장 테마 전환(setTheme) · 브랜드 디자인 토큰(customTheme) & 다국어(locale / localeStrings)',
      en: 'Built-in Themes (setTheme), Brand Tokens (customTheme) & Runtime i18n (locale)',
    },
    summary: {
      ko: '내장 다크·라이트 테마 전환(setTheme), CSS 변수 디자인 토큰 오버라이드(customTheme), 그리고 한·영 실시간 언어 전환(setLocale) 및 부분 문구 커스터마이징(localeStrings)을 다룹니다.',
      en: 'Switch built-in dark/light themes at runtime (setTheme), override brand CSS tokens (customTheme), and toggle Korean/English UI locales (setLocale & localeStrings).',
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
  RAW_CURRICULUM_STEPS.map(defineCurriculumStep);
