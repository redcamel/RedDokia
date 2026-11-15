import React from 'react';
import type { RedDokiaProps } from 'reddokia/react';
import type {
  PlaygroundFramework,
  StepSourceFiles
} from './components/CodeInspectorDrawer';
import type { LocalizedText } from './components/TutorialGuideBanner';

const componentLoaders = import.meta.glob<{
  default: React.ComponentType<
    Partial<RedDokiaProps> & { framework?: PlaygroundFramework }
  >;
}>(['../showcase/*/index.tsx', '../tutorial/*/index.tsx']);

const rawSourceLoaders = import.meta.glob<string>(
  [
    '../showcase/*/*.{ts,tsx}',
    '../tutorial/*/*.{ts,tsx}',
    '../tutorial/*/frameworks/*/*.{ts,tsx,vue,svelte}'
  ],
  { query: '?raw', import: 'default' }
);

export type TrackId =
  | 'showcase'
  | 'track1'
  | 'track2'
  | 'track3'
  | 'track4'
  | 'track5'
  | 'track6';

export type ExampleCategory = 'showcase' | 'tutorial';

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
    const relKey = `../${folderPath.replace(/^examples\//, '')}/index.tsx`;
    const loader = componentLoaders[relKey];
    if (!loader) {
      throw new Error(`Missing example component loader for ${relKey}`);
    }
    comp = React.lazy(loader);
    lazyComponentCache.set(folderPath, comp);
  }
  return comp;
}

async function loadStepSourceFiles(
  step: Pick<
    CurriculumStepDefinition,
    'id' | 'category' | 'folderPath' | 'supportedFrameworks'
  >,
  framework: PlaygroundFramework = 'react'
): Promise<StepSourceFiles> {
  const cacheKey = `${step.id}:${framework}`;
  const cached = sourceFilesCache.get(cacheKey);
  if (cached) return cached;

  const prefix = `../${step.folderPath.replace(/^examples\//, '')}`;
  const loadRaw = async (pathKey: string): Promise<string> => {
    const fn = rawSourceLoaders[pathKey];
    return fn ? await fn() : '';
  };

  if (step.supportedFrameworks) {
    const fwPrefix = `${prefix}/frameworks/${framework}`;
    const indexFile =
      framework === 'react'
        ? 'index.tsx'
        : framework === 'vue'
          ? 'App.vue'
          : framework === 'svelte'
            ? 'App.svelte'
            : 'index.ts';

    const panelKeys = Object.keys(rawSourceLoaders).filter(key => {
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
        ...panelKeys.map(k => loadRaw(k))
      ]);

    const extraEntries = panelKeys.map((key, idx) => {
      const fileName = key.slice(fwPrefix.length + 1);
      const baseId = fileName.replace(/\.[^.]+$/, '');
      const orderIdx = viewsSchemaTs.lastIndexOf(baseId);
      return {
        label: fileName,
        code: (panelRaws[idx] || '').replace(/\.\.\/\.\.\/\.\.\//g, '../'),
        orderIdx: orderIdx >= 0 ? orderIdx : 999999 + idx
      };
    });
    extraEntries.sort((a, b) => a.orderIdx - b.orderIdx);

    const resolvedFw: StepSourceFiles = {
      layoutSchemaTs,
      viewsSchemaTs,
      extraFiles: extraEntries.map(({ label, code }) => ({ label, code })),
      indexTsx: indexRaw.replace(/\.\.\/\.\.\//g, './')
    };
    sourceFilesCache.set(cacheKey, resolvedFw);
    return resolvedFw;
  }

  const [layoutSchemaTs, viewsSchemaTs, panelsTsx, indexTsx] =
    await Promise.all([
      loadRaw(`${prefix}/layoutSchema.ts`),
      loadRaw(`${prefix}/viewsSchema.ts`),
      loadRaw(`${prefix}/panels.tsx`),
      loadRaw(`${prefix}/index.tsx`)
    ]);

  const resolved: StepSourceFiles = {
    layoutSchemaTs,
    viewsSchemaTs,
    ...(panelsTsx ? { panelsTsx } : {}),
    indexTsx
  };
  sourceFilesCache.set(cacheKey, resolved);
  return resolved;
}

function defineCurriculumStep(def: CurriculumStepDefinition): CurriculumStepItem {
  return {
    ...def,
    Component: getLazyComponent(def.folderPath),
    loadFiles: (framework?: PlaygroundFramework) =>
      loadStepSourceFiles(def, framework)
  };
}


export const CURRICULUM_TRACKS: CurriculumTrackMeta[] = [
  {
    id: 'showcase',
    category: 'showcase',
    title: {
      ko: '실전 워크스페이스 쇼케이스',
      en: 'Workspace Showcases'
    }
  },
  {
    id: 'track1',
    category: 'tutorial',
    title: {
      ko: '🌱 Track 1 · 5분 입문 필수 코스 (01–05)',
      en: '🌱 Track 1 · 5-Min Beginner Essentials (01–05)'
    }
  },
  {
    id: 'track2',
    category: 'tutorial',
    title: {
      ko: '🛠️ Track 2 · 사이드바 · 드로어 & 쉘 바 (06–10)',
      en: '🛠️ Track 2 · Sidebars, Drawers & Shell Bars (06–10)'
    }
  },
  {
    id: 'track3',
    category: 'tutorial',
    title: {
      ko: '🛠️ Track 3 · 탭 기능 & 닫기 보호 (11–17)',
      en: '🛠️ Track 3 · Tab Features & Close Guard (11–17)'
    }
  },
  {
    id: 'track4',
    category: 'tutorial',
    title: {
      ko: '🛠️ Track 4 · 커스텀 UI & 외부 버튼 제어 (18–21)',
      en: '🛠️ Track 4 · Custom UI & External Control (18–21)'
    }
  },
  {
    id: 'track5',
    category: 'tutorial',
    title: {
      ko: '🚀 Track 5 · 플로팅 창 & 듀얼 모니터 팝아웃 (22–24)',
      en: '🚀 Track 5 · Floating & Multi-Monitor Pop-out (22–24)'
    }
  },
  {
    id: 'track6',
    category: 'tutorial',
    title: {
      ko: '🚀 Track 6 · 자동 저장 · 실행 취소 & 테마 (25–30)',
      en: '🚀 Track 6 · Auto-Save, Undo/Redo & Themes (25–30)'
    }
  }
];

const RAW_CURRICULUM_STEPS: CurriculumStepDefinition[] = [

  {
    id: 'showcase-webgpu-studio',
    category: 'showcase',
    folderPath: 'examples/showcase/webgpu-studio',
    trackId: 'showcase',
    stepBadge: 'STUDIO 3D',
    shortTitle: 'WebGPU 3D & Shader Studio',
    title: {
      ko: 'WebGPU 3D & 셰이더 스튜디오',
      en: 'WebGPU 3D & Shader Studio'
    },
    summary: {
      ko: '실시간 3D 뷰포트의 상태를 유지한 채 플로팅 창으로 분리하고, 하단 에셋 드로어와 동적 셰이더 탭을 함께 구성한 3D 스튜디오 예제입니다.',
      en: 'A 3D creative studio combining a persistent live viewport, slide-over asset drawer, and dynamic WGSL shader tabs.'
    },
    apiTags: ['Zero-Unmount', 'edgeDrawerSlots', 'renderGroupHeaderActions'],
    keywords: ['showcase', 'webgpu', '3d', 'studio', 'shader', 'drawer', 'float']
  },
  {
    id: 'showcase-ai-ide',
    category: 'showcase',
    folderPath: 'examples/showcase/ai-ide',
    trackId: 'showcase',
    stepBadge: 'AI IDE',
    shortTitle: 'AI Code Editor Workbench',
    title: {
      ko: 'AI 코드 에디터 워크벤치',
      en: 'AI Code Editor Workbench'
    },
    summary: {
      ko: '탐색기 프리뷰 탭, F2 탭 이름 변경, 슬라이드형 AI 어시스턴트 드로어, 라이트·다크 테마 전환을 결합한 코드 에디터 예제입니다.',
      en: 'A modern code editor integrating preview tabs, inline rename, a slide-over AI assistant drawer, and seamless light/dark themes.'
    },
    apiTags: ['preview', 'renamable', 'renderTab', 'edgeDrawerSlots'],
    keywords: ['showcase', 'ai', 'ide', 'preview', 'rename', 'f2', 'copilot']
  },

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
      en: 'Hello World — Your First Workspace'
    },
    summary: {
      ko: '평범한 컴포넌트 2개를 등록하고 { left, center }로 배치하는 가장 단순한 Hello World 예제입니다.',
      en: 'The simplest Hello World: register 2 plain components and place them in { left, center }.'
    },
    apiTags: ['RedDokiaGrid', 'views', '{ left, center }'],
    keywords: ['quickstart', 'hello', 'world', 'install', 'zero-config', '입문', '설치']
  },
  {
    id: 'step02-basic-split',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step02-basic-split',
    trackId: 'track1',
    stepBadge: 'STEP 02',
    shortTitle: 'Row / Col Splits',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '화면 가로·세로 분할하기 — { left, right, rightBottom } & 균등 정렬',
      en: 'Splitting Horizontally & Vertically — { left, right, rightBottom } & Equalize'
    },
    summary: {
      ko: '{ left, right, rightBottom } 선언만으로 좌측 패널과 우측 상·하단 3분할 화면을 만들고, 구분선 더블클릭으로 비율을 똑같이 맞춥니다.',
      en: 'Declare { left, right, rightBottom } to split left and right top/bottom panels, and double-click any divider to equalize sizes.'
    },
    apiTags: ['{ left, right, rightBottom }', 'equalizeSplit()'],
    keywords: ['row', 'col', 'split', 'equalize', '분할', '균등']
  },
  {
    id: 'step03-nested-corner',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step03-nested-corner',
    trackId: 'track1',
    stepBadge: 'STEP 03',
    shortTitle: '2×2 Grid & Center (+) Resize',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '4분할 대시보드 & 정중앙 십자(+) 동시 리사이즈',
      en: '2×2 Dashboard Grid & Center (+) 4-Way Resize'
    },
    summary: {
      ko: '가로·세로 구분선이 만나는 정중앙 십자(+) 지점을 드래그하면 4개 화면 크기가 한 번에 조절됩니다.',
      en: 'Drag the center (+) intersection where horizontal and vertical dividers meet to resize all 4 panes at once.'
    },
    apiTags: ['2×2 Grid', 'Center (+) Resize', 'swapGroups()'],
    keywords: ['nested', 'quad', 'corner', 'intersection', '코너', '중첩']
  },
  {
    id: 'step04-constraints-fixed',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step04-constraints-fixed',
    trackId: 'track1',
    stepBadge: 'STEP 04',
    shortTitle: 'Fixed Width & Min/Max Limits',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '사이드바 폭 고정(fixed) · 최소/최대 크기 제한 · 끝까지 밀어 접기(snap)',
      en: 'Fixed Sidebar Width, Min/Max Size Limits & Snap Collapse'
    },
    summary: {
      ko: '브라우저 창 크기가 바뀌어도 좌측 사이드바 폭(fixed: true)을 유지하고, 최소·최대 크기(minSize/maxSize)와 드래그 접힘(snap: true)을 지정합니다.',
      en: 'Keep sidebar width fixed on window resize (fixed: true), enforce minSize/maxSize bounds, and auto-collapse when dragged shut (snap: true).'
    },
    apiTags: ['fixed: true', 'minSize / maxSize', 'snap: true'],
    keywords: ['minsize', 'maxsize', 'fixed', 'snap', 'constraint', '고정', '스냅']
  },
  {
    id: 'step05-center-stage',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step05-center-stage',
    trackId: 'track1',
    stepBadge: 'STEP 05',
    shortTitle: 'Empty Editor Welcome Screen',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '빈 에디터 시작 화면 꾸미기 — centerStage & renderEmptyCenter',
      en: 'Custom Empty Editor Screen — centerStage & renderEmptyCenter'
    },
    summary: {
      ko: '중앙 작업 영역(centerStage: true)은 모든 탭을 닫아도 사라지지 않고 커스텀 시작 화면(renderEmptyCenter)을 보여줍니다.',
      en: 'A centerStage: true group stays open even when all its tabs are closed and displays your custom renderEmptyCenter welcome screen.'
    },
    apiTags: ['centerStage: true', 'renderEmptyCenter'],
    keywords: ['centerstage', 'empty', 'welcome', 'prune', '보호', '웰컴']
  },

  {
    id: 'step06-edge-slots',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step06-edge-slots',
    trackId: 'track2',
    stepBadge: 'STEP 06',
    shortTitle: 'Left / Right / Bottom Sidebars',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '좌·우·하단 사이드바 배치하기 — { left, center, right, bottom }',
      en: 'Left, Right & Bottom Sidebars — { left, center, right, bottom }'
    },
    summary: {
      ko: '{ left, leftBottom, center, right, rightBottom, bottom } 평면 객체만 선언하면 외곽 사이드바와 토글 아이콘 바가 자동 연결됩니다.',
      en: 'Declare { left, leftBottom, center, right, rightBottom, bottom } to automatically wire peripheral sidebars and EdgeBar toggle rails.'
    },
    apiTags: ['{ left, center, right, bottom }', 'edgeSlot', 'toggleEdgeSlot()'],
    keywords: ['edgeslot', 'sidebar', 'rail', 'bottom', '슬롯', '사이드바']
  },
  {
    id: 'step07-slide-drawer',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step07-slide-drawer',
    trackId: 'track2',
    stepBadge: 'STEP 07',
    shortTitle: 'Slide-Over Drawers',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '슬라이드 오버 드로어 — 중앙 화면을 가리지 않고 열리는 서랍 패널',
      en: 'Slide-Over Drawers — Overlay Sidebars Without Resizing Center'
    },
    summary: {
      ko: 'edgeDrawerSlots에 지정한 사이드바는 중앙 에디터 폭을 줄이지 않고 화면 위로 부드럽게 미끄러져 나오며 바깥을 클릭하면 자동으로 닫힙니다.',
      en: 'Slots listed in edgeDrawerSlots glide over the workspace without shrinking the center editor and auto-close on outside click.'
    },
    apiTags: ['edgeDrawerSlots', 'toggleEdgeSlotDrawer(slot)'],
    keywords: ['drawer', 'slide-over', 'overlay', '드로어', '오버레이']
  },
  {
    id: 'step08-headerless-locked',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step08-headerless-locked',
    trackId: 'track2',
    stepBadge: 'STEP 08',
    shortTitle: 'Headerless & Locked Groups',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '헤더리스 크롬(showHeader: false) & 잠금 그룹(locked: true)',
      en: 'Headerless Chrome (showHeader: false) & Locked Kiosk Groups'
    },
    summary: {
      ko: 'showHeader: false는 36px 탭 바를 숨겨 순수 캔버스/위젯에 100% 높이를 부여하며, locked: true는 외부 탭 드롭 병합과 분할로부터 그룹을 보호합니다.',
      en: 'showHeader: false removes the 36px tab bar for full-bleed widgets, while locked: true blocks external tab drops, splits, and accidental closes.'
    },
    apiTags: ['showHeader: false', 'locked: true', 'setGroupOptions()'],
    keywords: ['headerless', 'showheader', 'locked', 'kiosk', '헤더리스', '잠금']
  },
  {
    id: 'step09-shell-chrome',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step09-shell-chrome',
    trackId: 'track2',
    stepBadge: 'STEP 09',
    shortTitle: 'Full Shell & Custom Bar Slots',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '풀 워크벤치 쉘 크롬 (TopBar · StatusBar · 커스텀 우측 슬롯)',
      en: 'Full Workbench Shell Chrome (renderTopBarRight & renderStatusBarRight)'
    },
    summary: {
      ko: '내장 TopBar와 StatusBar를 활성화하면 View/Layout 드롭다운, Undo/Redo, 테마 스위처가 자동 제공되며, renderTopBarRight / renderStatusBarRight로 앱 고유 액션을 주입합니다.',
      en: 'Enable TopBar and StatusBar for built-in View/Layout menus and theme controls, and inject custom host UI via renderTopBarRight & renderStatusBarRight.'
    },
    apiTags: ['showTopBar', 'showStatusBar', 'renderTopBarRight', 'renderStatusBarRight'],
    keywords: ['topbar', 'statusbar', 'shell', 'chrome', '상단바', '상태바']
  },
  {
    id: 'step10-command-presets',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step10-command-presets',
    trackId: 'track2',
    stepBadge: 'STEP 10',
    shortTitle: 'Command Palette & Presets',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '커맨드 팔레트(Ctrl+K) 커스텀 명령 & 워크스페이스 레이아웃 프리셋',
      en: 'Command Palette (Ctrl+K) Custom Commands & Workspace Presets'
    },
    summary: {
      ko: 'commands와 presets 배열을 전달하면 Ctrl+K 팔레트 및 상단 Layout 메뉴에 즉시 통합되어, 코딩/디버깅/집중 모드 등 복합 레이아웃 구성을 원클릭으로 전환할 수 있습니다.',
      en: 'Pass commands and presets to integrate custom actions and one-click workspace layout switching directly into Ctrl+K and the Layout menu.'
    },
    apiTags: ['commands', 'presets', 'openCommandPalette()', 'Ctrl+K'],
    keywords: ['command', 'palette', 'ctrl+k', 'preset', '프리셋', '팔레트']
  },

  {
    id: 'step11-compass-docking',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step11-compass-docking',
    trackId: 'track3',
    stepBadge: 'STEP 11',
    shortTitle: '5-Zone Compass & Group Swap',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '5-Zone 도킹 나침반 HUD · 탭 삽입 핀 · 그룹 1:1 스왑',
      en: '5-Zone Dock Compass HUD, Tab Insertion Pin & Group Swap'
    },
    summary: {
      ko: '탭 드래그 시 타깃 중앙 5-Zone 나침반과 최외곽 4방향 Root-Edge 도킹 존, 탭바 수직 삽입 핀이 표시됩니다. 그룹 헤더 여백을 드래그하거나 swapGroups로 그룹 통째 맞교환도 가능합니다.',
      en: 'Dragging a tab reveals the 5-Zone Compass HUD, 4 Root-Edge drop targets, and tab-bar insertion pins. Swap entire groups via header drag or swapGroups().'
    },
    apiTags: ['5-Zone Compass', 'dockViewToGroup', 'dockViewToRootEdge', 'swapGroups'],
    keywords: ['compass', 'dock', 'pin', 'swap', 'drag', '나침반', '스왑']
  },
  {
    id: 'step12-preview-tab',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step12-preview-tab',
    trackId: 'track3',
    stepBadge: 'STEP 12',
    shortTitle: 'Italic Preview Tab Lifecycle',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '이탤릭 임시 프리뷰 탭(preview: true) 교체 및 정규 탭 승격',
      en: 'Italic Preview Tab Replacement & Permanent Promotion'
    },
    summary: {
      ko: '파일 트리를 탐색할 때 불필요한 탭이 계속 쌓이지 않도록 preview: true 탭은 기존 프리뷰 슬롯을 대체하며, 탭 더블클릭이나 promotePreviewView() 호출 시 일반 탭으로 고정됩니다.',
      en: 'preview: true tabs reuse the existing italic preview slot to prevent tab clutter, promoting to a permanent tab on double-click or promotePreviewView().'
    },
    apiTags: ['preview: true', 'openView(id, { preview: true })', 'promotePreviewView'],
    keywords: ['preview', 'italic', 'promote', 'explorer', '프리뷰', '승격']
  },
  {
    id: 'step13-inline-rename',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step13-inline-rename',
    trackId: 'track3',
    stepBadge: 'STEP 13',
    shortTitle: 'Inline Tab Rename (F2)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '인라인 탭 이름 변경 (F2 / 더블클릭 / renameView / onRenameView)',
      en: 'Inline Tab Rename (F2, Double-Click & onRenameView Callback)'
    },
    summary: {
      ko: 'renamable: true가 지정된 탭에서 F2 키, 탭 더블클릭, 또는 우클릭 메뉴를 통해 탭 제목을 인라인 편집하며 onRenameView 콜백으로 변경된 이름을 수신합니다.',
      en: 'Tabs with renamable: true support inline editing via F2, double-click, or context menu, emitting changes through onRenameView.'
    },
    apiTags: ['renamable: true', 'renameView(id, title)', 'onRenameView'],
    keywords: ['rename', 'f2', 'inline', 'title', '이름변경']
  },
  {
    id: 'step14-pinned-tabs',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step14-pinned-tabs',
    trackId: 'track3',
    stepBadge: 'STEP 14',
    shortTitle: 'Pinned Tabs & Wheel Scroll',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '고정 탭(pinned: true) 좌측 보호 격리 & 오버플로우 휠 스크롤',
      en: 'Pinned Tabs Left Isolation & Overflow Wheel Scrolling'
    },
    summary: {
      ko: 'pinned: true 탭은 항상 그룹 좌측 선두에 격리되어 닫기 버튼과 일괄 닫기로부터 보호되며, 탭이 많아질 경우 탭 바 위에서 마우스 휠만으로 부드럽게 가로 스크롤됩니다.',
      en: 'Pinned tabs stay isolated at the left edge and protected from bulk close, while overflowing tab bars support smooth mouse-wheel horizontal scrolling.'
    },
    apiTags: ['pinned: true', 'closable: false', 'togglePinView(id)'],
    keywords: ['pin', 'pinned', 'closable', 'scroll', 'wheel', '고정']
  },
  {
    id: 'step15-dirty-badge',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step15-dirty-badge',
    trackId: 'track3',
    stepBadge: 'STEP 15',
    shortTitle: 'Dirty Dot (●) & Live Badges',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '미저장 표시자(dirty ●) & 실시간 카운트 배지(updateView)',
      en: 'Unsaved Dirty Indicator (●) & Live Tab Badges (updateView)'
    },
    summary: {
      ko: 'setViewDirty로 에디터 탭의 미저장 도트(●)를 토글하고, updateView(id, { badge })로 진단 경고 수나 상태를 전체 리마운트 없이 즉시 패치합니다.',
      en: 'Toggle unsaved dots (●) with setViewDirty and patch live diagnostic counters or status badges via updateView without remounting.'
    },
    apiTags: ['dirty: true', 'badge', 'setViewDirty(id, bool)', 'updateView()'],
    keywords: ['dirty', 'badge', 'unsaved', 'updateview', '미저장', '배지']
  },
  {
    id: 'step16-close-guard',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step16-close-guard',
    trackId: 'track3',
    stepBadge: 'STEP 16',
    shortTitle: 'Async Close Guard (Promise)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '비동기 탭 닫기 인터셉터 (onBeforeCloseView Promise 모달)',
      en: 'Async Tab Close Guard (onBeforeCloseView Promise Interceptor)'
    },
    summary: {
      ko: '사용자가 × 버튼, 마우스 휠 클릭, 우클릭 메뉴, 또는 closeView()를 호출할 때 onBeforeCloseView에서 Promise<boolean>을 반환해 커스텀 저장 확인 모달로 닫기를 보류/취소합니다.',
      en: 'Intercept × clicks, middle-clicks, context-menu closes, and closeView() by returning a Promise<boolean> from onBeforeCloseView.'
    },
    apiTags: ['onBeforeCloseView', 'Promise<boolean>', 'Close Interceptor'],
    keywords: ['close', 'guard', 'promise', 'modal', 'confirm', '닫기', '보호']
  },
  {
    id: 'step17-bulk-close-mru',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step17-bulk-close-mru',
    trackId: 'track3',
    stepBadge: 'STEP 17',
    shortTitle: 'Bulk Close & MRU Focus',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '탭 일괄 닫기 4종 (Saved / Others / Right / All) & MRU 포커스 복귀',
      en: 'Bulk Close Actions (Saved / Others / Right / All) & MRU Focus'
    },
    summary: {
      ko: '우클릭 메뉴 및 컨트롤러 API로 저장된 탭만 닫기(closeSavedViews), 우측 탭 닫기, 다른 탭 닫기를 지원하며, 고정(pinned) 탭과 미저장 탭을 안전하게 보호하고 직전 활성 탭(MRU)으로 포커스를 복귀시킵니다.',
      en: 'Close saved, right-side, or other tabs in one call while automatically protecting pinned/unsaved tabs and restoring Most-Recently-Used focus.'
    },
    apiTags: ['closeSavedViews', 'closeOtherViews', 'closeViewsToRight', 'MRU Focus'],
    keywords: ['bulk', 'mru', 'closesavedviews', 'closeotherviews', '일괄닫기']
  },

  {
    id: 'step18-custom-tab',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step18-custom-tab',
    trackId: 'track4',
    stepBadge: 'STEP 18',
    shortTitle: 'Custom Tab Renderer (renderTab)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '커스텀 탭 렌더러 (renderTab & defaultTab 래핑 확장)',
      en: 'Custom Tab Chrome Renderer (renderTab & defaultTab Composition)'
    },
    summary: {
      ko: 'renderTab 콜백에서 기본 탭 노드(defaultTab)를 감싸거나 완전히 대체하여 서비스 헬스 도트, 지연시간 배지, 활성 그라데이션 인디케이터 등 도메인 특화 탭 UI를 구현합니다.',
      en: 'Wrap defaultTab or render bespoke tab chrome in renderTab with live health indicators, latency pills, and active gradient underlines.'
    },
    apiTags: ['renderTab', 'RedDokiaTabRenderProps', 'defaultTab'],
    keywords: ['rendertab', 'custom', 'tab', 'chrome', '커스텀탭']
  },
  {
    id: 'step19-header-context-menu',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step19-header-context-menu',
    trackId: 'track4',
    stepBadge: 'STEP 19',
    shortTitle: 'Header Actions & Context Menu',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '그룹 헤더 커스텀 액션 · 탭 우클릭 메뉴 확장 · 탭 복제 팩토리',
      en: 'Group Header Actions, Custom Context Menu & onDuplicateView'
    },
    summary: {
      ko: '각 그룹 헤더 우측에 전용 버튼(renderGroupHeaderActions)을 배치하고, 탭 우클릭 메뉴에 도메인 전용 항목(getTabContextMenuItems)을 주입하며, 단일 탭 분할 시 복제 동작(onDuplicateView)을 제어합니다.',
      en: 'Inject per-group toolbar buttons via renderGroupHeaderActions, extend tab right-click menus via getTabContextMenuItems, and customize single-tab split cloning.'
    },
    apiTags: ['renderGroupHeaderActions', 'getTabContextMenuItems', 'onDuplicateView'],
    keywords: ['header', 'actions', 'contextmenu', 'duplicate', '우클릭', '헤더']
  },
  {
    id: 'step20-external-controller',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step20-external-controller',
    trackId: 'track4',
    stepBadge: 'STEP 20',
    shortTitle: 'External Controller & Zen Mode',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '외부 호스트 앱 제어 (onReady 컨트롤러) · 방향 포커스 · Zen 최대화',
      en: 'External Host Control (onReady), Spatial Focus & Zen Maximize'
    },
    summary: {
      ko: '실제 애플리케이션에서 가장 많이 쓰는 패턴입니다. onReady로 획득한 controller를 통해 외부 헤더/단축키에서 인접 그룹 포커스 이동(focusAdjacentGroup), 탭 이동, Zen 최대화를 명령형으로 제어합니다.',
      en: 'Capture RedDokiaController via onReady to drive spatial focus navigation, cross-group tab moves, and Zen Mode maximize from your own app toolbar.'
    },
    apiTags: ['onReady(ctrl)', 'focusAdjacentGroup', 'moveActiveViewToAdjacentGroup', 'toggleMaximizeGroup'],
    keywords: ['onready', 'controller', 'external', 'focus', 'zen', 'maximize', '외부제어']
  },
  {
    id: 'step21-dynamic-views',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step21-dynamic-views',
    trackId: 'track4',
    stepBadge: 'STEP 21',
    shortTitle: 'Dynamic Views & Params',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '런타임 동적 탭 생성 (templateId · params · registerView)',
      en: 'Runtime Dynamic Views (templateId, params & registerView)'
    },
    summary: {
      ko: '사전 등록된 뷰 템플릿(templateId)에 서로 다른 params 데이터를 전달하거나 registerView()를 호출하여 런타임에 파일·노드·엔티티별 탭을 동적으로 생성합니다.',
      en: 'Create parameterized tab instances at runtime from a reusable templateId or register new views dynamically via registerView().'
    },
    apiTags: ['openView(id, { templateId, params })', 'registerView(spec)'],
    keywords: ['dynamic', 'templateid', 'params', 'registerview', 'spawn', '동적']
  },

  {
    id: 'step22-zero-unmount',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step22-zero-unmount',
    trackId: 'track5',
    stepBadge: 'STEP 22',
    shortTitle: 'State Preservation Across Moves',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '패널 이동 시 상태 100% 보존 — 분할·플로팅 시에도 초기화 없음',
      en: '100% State Preservation — Never Resets on Split or Float'
    },
    summary: {
      ko: '탭을 다른 그룹으로 옮기거나 플로팅 창으로 분리해도 컴포넌트가 다시 마운트되지 않아 3D 캔버스·타이머·입력값이 그대로 유지됩니다.',
      en: 'Moving tabs across splits or detaching into floating windows never unmounts your component, preserving 3D canvases, timers, and inputs.'
    },
    apiTags: ['Zero-Unmount', 'eagerMount: true'],
    keywords: ['zero-unmount', 'portal', 'keep-alive', 'lazy', 'eagermount', '포털']
  },
  {
    id: 'step23-floating-windows',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step23-floating-windows',
    trackId: 'track5',
    stepBadge: 'STEP 23',
    shortTitle: 'Floating Windows & Roll-up',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: 'Tear-Off 플로팅 윈도우 (Alt 스냅 우회 · 멀티탭 floatGroup · Roll-up 접기)',
      en: 'Tear-Off Floating Windows (Alt Bypass, Multi-Tab floatGroup & Roll-up)'
    },
    summary: {
      ko: '드래그 중 Alt 키를 누르면 도킹 스냅을 우회해 즉시 플로팅 창으로 분리되며, 단일 탭(floatView)과 멀티탭 그룹(floatGroup), 8방향 리사이즈, 헤더 Roll-up 접기 및 최대화를 모두 지원합니다.',
      en: 'Hold Alt while dragging to tear off into an 8-way resizable floating window, supporting multi-tab floatGroup, Roll-up shade collapse, and re-docking.'
    },
    apiTags: ['floatView', 'floatGroup', 'toggleFloatingCollapse', 'redockFloatingGroup'],
    keywords: ['float', 'floating', 'tear-off', 'alt', 'rollup', '플로팅']
  },
  {
    id: 'step24-popout-portal',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step24-popout-portal',
    trackId: 'track5',
    stepBadge: 'STEP 24',
    shortTitle: 'Multi-Monitor OS Pop-out',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '멀티 모니터 OS 브라우저 창 팝아웃 (popoutView · popoutGroup · 개별 탭 복귀)',
      en: 'Multi-Monitor OS Browser Pop-out (popoutView, popoutGroup & Per-Tab Recall)'
    },
    summary: {
      ko: '네이티브 window.open 창으로 단일 탭 또는 멀티탭 그룹을 분리하여 서브 모니터로 배치하며, 스타일시트·테마가 실시간 동기화되고 개별 탭 × 버튼으로 한 탭씩 본체 복귀가 가능합니다.',
      en: 'Detach single tabs or multi-tab groups into native OS browser windows for multi-monitor setups with live theme sync and per-tab recall.'
    },
    apiTags: ['popoutView', 'popoutGroup', 'dockBackPopoutView', 'getPopoutViewIds'],
    keywords: ['popout', 'window.open', 'multi-monitor', 'portal', '팝아웃']
  },

  {
    id: 'step25-auto-persistence',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step25-auto-persistence',
    trackId: 'track6',
    stepBadge: 'STEP 25',
    shortTitle: 'Auto Persistence & storageVersion',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '자동 localStorage 영속화 (storageKey) & 스키마 버전 마이그레이션 (storageVersion)',
      en: 'Auto localStorage Persistence (storageKey) & Schema Cache Migration'
    },
    summary: {
      ko: 'storageKey만 지정하면 분할 비율·활성 탭·플로팅 좌표가 자동 저장 및 복원되며, 앱 배포 시 기본 레이아웃이 바뀌면 storageVersion만 올려 구버전 캐시를 안전하게 무효화합니다.',
      en: 'Set storageKey to auto-persist user layouts across reloads, and bump storageVersion on app updates to cleanly invalidate stale layout caches.'
    },
    apiTags: ['storageKey', 'storageVersion', 'Auto localStorage'],
    keywords: ['storagekey', 'storageversion', 'localstorage', 'persist', '저장', '영속화']
  },
  {
    id: 'step26-json-snapshot',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step26-json-snapshot',
    trackId: 'track6',
    stepBadge: 'STEP 26',
    shortTitle: 'JSON Snapshot Export / Import',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '무손실 JSON 레이아웃 스냅샷 직렬화 (exportLayoutJson / importLayoutJson)',
      en: 'Lossless JSON Layout Snapshot (exportLayoutJson / importLayoutJson)'
    },
    summary: {
      ko: '그리드 트리, 플로팅 창, 드로어 슬롯, 동적 뷰 메타데이터 전체를 단일 JSON 문자열로 추출해 DB/클라우드 프로필에 저장하고 언제든 원상 복원합니다.',
      en: 'Serialize the entire grid tree, floating windows, drawer slots, and runtime view metadata to JSON for cloud profile sync and instant restore.'
    },
    apiTags: ['exportLayoutJson()', 'importLayoutJson(json)', 'RedDokiaSerializedSnapshot'],
    keywords: ['json', 'snapshot', 'export', 'import', 'serialize', '스냅샷', '직렬화']
  },
  {
    id: 'step27-time-machine',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step27-time-machine',
    trackId: 'track6',
    stepBadge: 'STEP 27',
    shortTitle: 'Layout History (Alt+Z)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '레이아웃 실행 취소 및 다시 실행 (Alt+Z Undo / Redo)',
      en: 'Layout History Stack (Alt+Z Undo / Redo)'
    },
    summary: {
      ko: '분할, 도킹, 패널 접기, 플로팅 등 모든 구조적 변경이 30단계 히스토리 버퍼에 자동 기록되어 Alt+Z / Alt+Shift+Z 단축키로 즉시 되돌리거나 다시 실행할 수 있습니다.',
      en: 'Structural layout changes are recorded in a 30-step ring buffer for instant Alt+Z Undo and Alt+Shift+Z Redo.'
    },
    apiTags: ['undoLayout() / Alt+Z', 'redoLayout()', 'canUndoLayout', 'canRedoLayout'],
    keywords: ['undo', 'redo', 'history', 'alt+z', 'timemachine', '타임머신', '히스토리']
  },
  {
    id: 'step28-responsive-collapse',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step28-responsive-collapse',
    trackId: 'track6',
    stepBadge: 'STEP 28',
    shortTitle: 'Responsive Auto-Collapse',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '좁은 화면 반응형 자동 접힘 — 우측 → 좌측 → 하단 순서로 자동 정리',
      en: 'Responsive Auto-Collapse — Folds Sidebars on Narrow Screens'
    },
    summary: {
      ko: '창 폭이 좁아지면 우측 → 좌측 → 하단 순서로 사이드바를 자동으로 접어 중앙 화면을 확보하고, 창이 넓어지면 다시 펼쳐집니다.',
      en: 'Automatically folds right → left → bottom sidebars as the screen narrows, and restores them when widened.'
    },
    apiTags: ['responsiveCollapse'],
    keywords: ['responsive', 'collapse', 'hysteresis', 'mobile', '반응형', '자동축소']
  },
  {
    id: 'step30-resize-a11y',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step30-resize-a11y',
    trackId: 'track6',
    stepBadge: 'STEP 30',
    shortTitle: 'Real-Time Resize & Keyboard Shortcuts',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '실시간 패널 리사이즈 콜백(onViewResize) & 키보드 분할선 제어',
      en: 'Real-Time Panel Resize Callback (onViewResize) & Keyboard Control'
    },
    summary: {
      ko: '구분선을 드래그할 때마다 onViewResize로 실시간 픽셀 크기를 전달받아 3D 캔버스·차트 해상도를 맞추고, 화살표 키로 분할선을 조절합니다.',
      en: 'Receive live pixel dimensions during divider drags via onViewResize to sync 3D canvases or charts, and resize dividers with Arrow keys.'
    },
    apiTags: ['onViewResize(event)', 'Keyboard Arrow Resize'],
    keywords: ['resize', '120fps', 'onviewresize', 'a11y', 'keyboard', '접근성', '리사이즈']
  }
];

export const CURRICULUM_STEPS: CurriculumStepItem[] = RAW_CURRICULUM_STEPS.map(defineCurriculumStep);
