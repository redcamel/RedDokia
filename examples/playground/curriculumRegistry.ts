import React from 'react';
import type { RedDokiaProps } from 'reddokia/react';
import type {
  PlaygroundFramework,
  StepSourceFiles
} from './components/CodeInspectorDrawer';
import type {
  CurriculumQuest,
  CurriculumQuickAction,
  LocalizedText
} from './components/TutorialGuideBanner';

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
  quests: CurriculumQuest[];
  quickActions: CurriculumQuickAction[];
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

function findGroupInNode(node: any, groupId: string): any | null {
  if (!node) return null;
  if (node.type === 'group') {
    if (node.id === groupId) return node;
    if (groupId === 'center' && (node.isCenterRootGroup || node.role === 'document')) return node;
    if (groupId === 'left' && node.edgeSlot === 'left-top') return node;
    if (groupId === 'right' && node.edgeSlot === 'right-top') return node;
    if (groupId === 'bottom' && node.edgeSlot === 'bottom') return node;
  }
  if (Array.isArray(node.children)) {
    for (let i = 0; i < node.children.length; i++) {
      const found = findGroupInNode(node.children[i], groupId);
      if (found) return found;
    }
  }
  return null;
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
    keywords: ['showcase', 'webgpu', '3d', 'studio', 'shader', 'drawer', 'float'],
    quests: [
      {
        id: 'sc3d-float',
        text: {
          ko: '3D 뷰포트를 플로팅 창으로 분리해도 Mount #1과 프레임 루프가 끊기지 않는지 확인해 보세요.',
          en: 'Float the 3D viewport and verify Mount #1 and Frame counter continue without unmounting.'
        }
      },
      {
        id: 'sc3d-wgsl',
        text: {
          ko: '중앙 그룹 헤더의 [+ WGSL] 버튼을 눌러 새 셰이더 탭을 동적으로 생성해 보세요.',
          en: 'Click [+ WGSL] in the center group header to dynamically spawn a new shader tab.'
        }
      }
    ],
    quickActions: [
      {
        id: 'sc3d-act-float',
        label: { ko: '3D 뷰포트 플로팅 분리', en: 'Float 3D Viewport' },
        tone: 'primary',
        run: ctrl =>
          ctrl.floatView('viewport-webgpu', {
            left: 160,
            top: 96,
            width: 520,
            height: 360
          })
      },
      {
        id: 'sc3d-act-drawer',
        label: { ko: '하단 에셋 드로어 열기/닫기', en: 'Toggle Asset Drawer' },
        tone: 'neutral',
        run: ctrl => ctrl.toggleEdgeSlot('bottom')
      }
    ]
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
    keywords: ['showcase', 'ai', 'ide', 'preview', 'rename', 'f2', 'copilot'],
    quests: [
      {
        id: 'scai-theme',
        text: {
          ko: '상단 바 테마 메뉴나 버튼을 눌러 Light / Dark 테마 전환을 확인해 보세요.',
          en: 'Switch between Light and Dark themes to inspect semantic panel theming.'
        }
      },
      {
        id: 'scai-preview',
        text: {
          ko: '좌측 탐색기에서 파일을 클릭해 프리뷰 탭으로 열고, 더블클릭해 일반 탭으로 고정해 보세요.',
          en: 'Single-click a file in Explorer to open a preview tab, or double-click to keep it open.'
        }
      }
    ],
    quickActions: [
      {
        id: 'scai-act-copilot',
        label: { ko: 'AI Copilot 드로어 토글', en: 'Toggle AI Copilot Drawer' },
        tone: 'primary',
        run: ctrl => ctrl.toggleEdgeSlot('right-top')
      },
      {
        id: 'scai-act-theme',
        label: { ko: 'Light / Dark 테마 전환', en: 'Toggle Light / Dark' },
        tone: 'neutral',
        run: ctrl =>
          ctrl.setTheme(
            ctrl.getLayoutState().themeId === 'light' ? 'dark' : 'light'
          )
      }
    ]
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
    keywords: ['quickstart', 'hello', 'world', 'install', 'zero-config', '입문', '설치'],
    quests: [
      {
        id: 'q1-resize',
        text: {
          ko: '가운데 구분선을 좌우로 드래그해 두 패널의 크기를 조절해 보세요.',
          en: 'Drag the center divider left or right to resize both panels.'
        }
      },
      {
        id: 'q1-split',
        text: {
          ko: '탭 제목을 드래그하거나 아래 버튼을 눌러 화면을 분할해 보세요.',
          en: 'Drag a tab header or click Split Panel below to split the screen.'
        }
      }
    ],
    quickActions: [
      {
        id: 'qs-split-right',
        label: { ko: '화면 상하 분할해보기', en: 'Split Panel Vertically' },
        tone: 'primary',
        run: ctrl => ctrl.splitActiveGroup('vertical')
      }
    ]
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
    keywords: ['row', 'col', 'split', 'equalize', '분할', '균등'],
    quests: [
      {
        id: 'q2-drag',
        text: {
          ko: '가로 또는 세로 분할선(Sash)을 드래그하여 비율을 변경해 보세요.',
          en: 'Drag either the vertical or horizontal sash to change panel ratios.'
        }
      },
      {
        id: 'q2-equalize',
        text: {
          ko: '분할선을 더블클릭하거나 50:50 균등 배분 액션을 실행해 보세요.',
          en: 'Double-click a sash or run Equalize 50:50 to balance sibling panels.'
        }
      }
    ],
    quickActions: [
      {
        id: 'eq-root',
        label: { ko: '좌/우 50:50 균등 분할', en: 'Equalize Root 50:50' },
        tone: 'primary',
        run: ctrl => ctrl.equalizeSplit(ctrl.getLayoutState().rootGrid.id)
      },
      {
        id: 'eq-col',
        label: { ko: '우측 상/하 균등 분할', en: 'Equalize Right Col' },
        tone: 'teal',
        run: ctrl => {
          const rightCol = ctrl.getLayoutState().rootGrid.children[1];
          if (rightCol?.type === 'split') ctrl.equalizeSplit(rightCol.id);
        }
      }
    ]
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
    keywords: ['nested', 'quad', 'corner', 'intersection', '코너', '중첩'],
    quests: [
      {
        id: 'q3-corner',
        text: {
          ko: '정중앙 십자(+) 교차점에 마우스를 올려 대각선으로 4개 패널을 동시에 리사이즈해 보세요.',
          en: 'Drag the center (+) intersection diagonally to resize all 4 panels at once.'
        }
      },
      {
        id: 'q3-swap',
        text: {
          ko: 'NW 패널과 SE 패널의 탭을 서로 맞바꾸거나 드래그해 이동시켜 보세요.',
          en: 'Swap NW and SE quadrants or drag a tab across quadrants.'
        }
      }
    ],
    quickActions: [
      {
        id: 'quad-swap',
        label: { ko: 'NW ↔ SE 대각 스왑', en: 'Swap NW ↔ SE' },
        tone: 'primary',
        run: ctrl => {
          const root = ctrl.getLayoutState().rootGrid;
          const nw = root.children[0]?.type === 'split' ? root.children[0].children[0] : null;
          const se = root.children[1]?.type === 'split' ? root.children[1].children[1] : null;
          if (nw?.type === 'group' && se?.type === 'group') {
            ctrl.swapGroups(nw.id, se.id);
          }
        }
      },
      {
        id: 'quad-eq',
        label: { ko: '4분할 정중앙 정렬', en: 'Equalize All Quadrants' },
        tone: 'teal',
        run: ctrl => {
          const root = ctrl.getLayoutState().rootGrid;
          ctrl.equalizeSplit(root.id);
          if (root.children[0]?.type === 'split') ctrl.equalizeSplit(root.children[0].id);
          if (root.children[1]?.type === 'split') ctrl.equalizeSplit(root.children[1].id);
        }
      }
    ]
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
    keywords: ['minsize', 'maxsize', 'fixed', 'snap', 'constraint', '고정', '스냅'],
    quests: [
      {
        id: 'q4-snap',
        text: {
          ko: '분할선을 끝까지 밀거나 버튼을 눌러 snap 패널을 접음(Collapse) 상태로 전환해 보세요.',
          en: 'Drag a sash past its snap threshold or toggle collapse on a snap sidebar.'
        }
      },
      {
        id: 'q4-width',
        text: {
          ko: '상단 컨테이너 폭 슬라이더를 조절해 fixed: true 좌측 패널이 220px을 고정 유지하는지 확인해 보세요.',
          en: 'Adjust the container width simulator bar to see fixed: true hold 220px.'
        }
      }
    ],
    quickActions: [
      {
        id: 'const-toggle-left',
        label: { ko: '좌측 Fixed 패널 접기/펼치기', en: 'Toggle Fixed Sidebar' },
        tone: 'primary',
        run: ctrl => ctrl.toggleGroupCollapse('left')
      },
      {
        id: 'const-toggle-right',
        label: { ko: '우측 Snap 패널 접기/펼치기', en: 'Toggle Snap Inspector' },
        tone: 'teal',
        run: ctrl => ctrl.toggleGroupCollapse('right')
      }
    ]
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
    keywords: ['centerstage', 'empty', 'welcome', 'prune', '보호', '웰컴'],
    quests: [
      {
        id: 'q5-prune',
        text: {
          ko: '좌측 일반 그룹의 탭 2개를 모두 닫아 그룹이 자동 정리(Auto-Prune)되는지 확인해 보세요.',
          en: 'Close both tabs in the left group to watch it auto-prune from the tree.'
        }
      },
      {
        id: 'q5-empty-center',
        text: {
          ko: '중앙 CenterStage의 모든 탭을 닫아 renderEmptyCenter 커스텀 웰컴 화면을 띄워 보세요.',
          en: 'Close all CenterStage tabs to reveal the custom renderEmptyCenter screen.'
        }
      }
    ],
    quickActions: [
      {
        id: 'cs-close-left',
        label: { ko: '좌측 일반 그룹 비우기 (Prune)', en: 'Close Left Group Tabs' },
        tone: 'amber',
        run: ctrl => {
          ctrl.closeView('cs-tool-a');
          ctrl.closeView('cs-tool-b');
        }
      },
      {
        id: 'cs-close-center',
        label: { ko: 'CenterStage 탭 모두 닫기', en: 'Empty CenterStage' },
        tone: 'primary',
        run: ctrl => ctrl.closeAllViews('center')
      },
      {
        id: 'cs-reopen',
        label: { ko: '문서 다시 열기', en: 'Reopen Document' },
        tone: 'teal',
        run: ctrl => ctrl.openView('cs-doc-1', 'center')
      }
    ]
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
    keywords: ['edgeslot', 'sidebar', 'rail', 'bottom', '슬롯', '사이드바'],
    quests: [
      {
        id: 'q6-toggle-slot',
        text: {
          ko: '좌/우 외곽 레일(EdgeBar)의 아이콘을 클릭해 개별 슬롯을 접거나 펼쳐 보세요.',
          en: 'Click an icon on the left or right EdgeBar rail to collapse/expand a slot.'
        }
      },
      {
        id: 'q6-dock-edge',
        text: {
          ko: '탭을 드래그하여 다른 외곽 EdgeBar 슬롯 위로 이동시켜 도킹해 보세요.',
          en: 'Drag a tab onto another EdgeBar slot or toggle the bottom terminal slot.'
        }
      }
    ],
    quickActions: [
      {
        id: 'edge-toggle-left',
        label: { ko: '좌측 컬럼 일괄 토글', en: 'Toggle Left Column' },
        tone: 'primary',
        run: ctrl => ctrl.toggleLeftColumn()
      },
      {
        id: 'edge-toggle-bot',
        label: { ko: '하단 슬롯 토글', en: 'Toggle Bottom Slot' },
        tone: 'teal',
        run: ctrl => ctrl.toggleEdgeSlot('bottom')
      }
    ]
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
    keywords: ['drawer', 'slide-over', 'overlay', '드로어', '오버레이'],
    quests: [
      {
        id: 'q7-open-drawer',
        text: {
          ko: '좌/우 EdgeBar 아이콘을 눌러 드로어를 열고 중앙 뷰포트 폭이 변하지 않는지 확인해 보세요.',
          en: 'Open a drawer from the EdgeBar and verify CenterStage width stays unchanged.'
        }
      },
      {
        id: 'q7-mode-switch',
        text: {
          ko: '드로어 헤더의 핀 아이콘 또는 아래 버튼으로 Grid Push ↔ Slide-Over 모드를 전환해 보세요.',
          en: 'Switch right-top between Slide-Over Drawer and docked Grid Push mode.'
        }
      }
    ],
    quickActions: [
      {
        id: 'drw-open-right',
        label: { ko: '우측 드로어 열기/닫기', en: 'Toggle Right Drawer' },
        tone: 'primary',
        run: ctrl => ctrl.toggleEdgeSlot('right-top')
      },
      {
        id: 'drw-mode-right',
        label: { ko: 'Drawer ↔ Grid 모드 전환', en: 'Switch Drawer/Grid Mode' },
        tone: 'teal',
        run: ctrl => ctrl.toggleEdgeSlotDrawer('right-top')
      }
    ]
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
    keywords: ['headerless', 'showheader', 'locked', 'kiosk', '헤더리스', '잠금'],
    quests: [
      {
        id: 'q8-show-header',
        text: {
          ko: 'setGroupOptions로 우측 키오스크 그룹의 탭 헤더를 런타임에 표시해 보세요.',
          en: 'Reveal the right kiosk group header at runtime via setGroupOptions.'
        }
      },
      {
        id: 'q8-unlock',
        text: {
          ko: '우측 그룹의 잠금(locked)을 해제한 뒤 좌측 탭을 드래그하여 병합해 보세요.',
          en: 'Unlock the right group so tabs can be dropped or split freely.'
        }
      }
    ],
    quickActions: [
      {
        id: 'hl-unlock-show',
        label: { ko: '우측 헤더 표시 + 잠금 해제', en: 'Show Header & Unlock' },
        tone: 'primary',
        run: ctrl =>
          ctrl.setGroupOptions('right', {
            showHeader: true,
            locked: false
          })
      },
      {
        id: 'hl-lock-hide',
        label: { ko: '다시 키오스크 잠금 모드', en: 'Re-Lock Headerless Kiosk' },
        tone: 'amber',
        run: ctrl =>
          ctrl.setGroupOptions('right', {
            showHeader: false,
            locked: true
          })
      }
    ]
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
    keywords: ['topbar', 'statusbar', 'shell', 'chrome', '상단바', '상태바'],
    quests: [
      {
        id: 'q9-zen',
        text: {
          ko: '워크벤치 내장 TopBar 메뉴 또는 커스텀 버튼으로 Zen 최대화를 실행해 보세요.',
          en: 'Trigger Zen Mode maximize from the workbench TopBar or quick action.'
        }
      },
      {
        id: 'q9-theme',
        text: {
          ko: '워크벤치 TopBar 우측의 테마 아이콘을 클릭해 Light/Dark 테마를 전환해 보세요.',
          en: 'Toggle Light/Dark theme from the built-in TopBar theme button.'
        }
      }
    ],
    quickActions: [
      {
        id: 'sh-zen',
        label: { ko: 'Zen 최대화 토글', en: 'Toggle Zen Maximize' },
        tone: 'primary',
        run: ctrl => ctrl.toggleMaximizeGroup()
      },
      {
        id: 'sh-palette',
        label: { ko: '커맨드 팔레트 열기 (Ctrl+K)', en: 'Open Command Palette' },
        tone: 'teal',
        run: ctrl => ctrl.openCommandPalette()
      }
    ]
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
    keywords: ['command', 'palette', 'ctrl+k', 'preset', '프리셋', '팔레트'],
    quests: [
      {
        id: 'q10-open-palette',
        text: {
          ko: 'Ctrl+K(또는 상단 검색바/버튼)를 눌러 커맨드 팔레트를 열어 보세요.',
          en: 'Open the Command Palette via Ctrl+K, TopBar search, or the button.'
        }
      },
      {
        id: 'q10-switch-preset',
        text: {
          ko: '팔레트나 상단 Layout 메뉴에서 다른 레이아웃 프리셋을 선택해 전환해 보세요.',
          en: 'Apply a workspace preset from the Command Palette or Layout menu.'
        }
      }
    ],
    quickActions: [
      {
        id: 'cmd-open',
        label: { ko: '커맨드 팔레트 열기 (Ctrl+K)', en: 'Open Command Palette' },
        tone: 'primary',
        run: ctrl => ctrl.openCommandPalette()
      }
    ]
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
    keywords: ['compass', 'dock', 'pin', 'swap', 'drag', '나침반', '스왑'],
    quests: [
      {
        id: 'q11-dock',
        text: {
          ko: '좌측 탭을 드래그해 우측 그룹의 5-Zone 나침반(상/하/좌/우/중앙)에 드롭해 보세요.',
          en: 'Drag a tab from the left group onto the right 5-Zone Compass HUD.'
        }
      },
      {
        id: 'q11-swap',
        text: {
          ko: '그룹 헤더 여백을 반대편으로 드래그하거나 swapGroups 액션으로 두 그룹을 맞바꿔 보세요.',
          en: 'Swap both groups via header drag-drop or swapGroups().'
        }
      }
    ],
    quickActions: [
      {
        id: 'cmp-swap',
        label: { ko: '좌/우 그룹 1:1 스왑', en: 'Swap Left ↔ Right Groups' },
        tone: 'primary',
        run: ctrl => ctrl.swapGroups('center', 'right')
      },
      {
        id: 'cmp-root-bot',
        label: { ko: '탭을 최하단 Root-Edge로 도킹', en: 'Dock Tab to Root Bottom' },
        tone: 'teal',
        run: ctrl => ctrl.dockViewToRootEdge('compass-tab-2', 'bottom')
      }
    ]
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
    keywords: ['preview', 'italic', 'promote', 'explorer', '프리뷰', '승격'],
    quests: [
      {
        id: 'q12-browse',
        text: {
          ko: '좌측 파일 목록을 단일 클릭해 이탤릭 프리뷰 탭이 한 자리에서 교체되는지 확인해 보세요.',
          en: 'Single-click files in the tree to see the italic preview slot get reused.'
        }
      },
      {
        id: 'q12-promote',
        text: {
          ko: '이탤릭 프리뷰 탭을 더블클릭하거나 승격 버튼을 눌러 정규 탭으로 고정해 보세요.',
          en: 'Double-click the italic preview tab or click Promote to keep it open.'
        }
      }
    ],
    quickActions: [
      {
        id: 'prev-promote',
        label: { ko: '현재 프리뷰 탭 정규 승격', en: 'Promote Active Preview' },
        tone: 'primary',
        run: ctrl => {
          const st = ctrl.getLayoutState();
          const g = findGroupInNode(st.rootGrid, 'center');
          if (g?.activeViewId) ctrl.promotePreviewView(g.activeViewId);
        }
      }
    ]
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
    keywords: ['rename', 'f2', 'inline', 'title', '이름변경'],
    quests: [
      {
        id: 'q13-rename',
        text: {
          ko: '탭을 클릭한 뒤 F2 키(또는 더블클릭/액션 버튼)로 탭 이름을 변경해 보세요.',
          en: 'Rename a tab via F2, double-click, or the programmatic rename button.'
        }
      }
    ],
    quickActions: [
      {
        id: 'ren-api',
        label: { ko: '첫 번째 탭 이름 변경 (API)', en: 'Rename Tab via API' },
        tone: 'primary',
        run: ctrl => ctrl.renameView('ren-shader-a', 'PBR_Lit_Master.wgsl')
      }
    ]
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
    keywords: ['pin', 'pinned', 'closable', 'scroll', 'wheel', '고정'],
    quests: [
      {
        id: 'q14-pin',
        text: {
          ko: '일반 탭을 우클릭해 고정(Pin)하거나 아래 버튼으로 togglePinView를 실행해 보세요.',
          en: 'Right-click a tab to Pin/Unpin it, or trigger togglePinView below.'
        }
      }
    ],
    quickActions: [
      {
        id: 'pin-toggle-1',
        label: { ko: 'pin-tab-1 고정 토글', en: 'Toggle Pin on Tab #1' },
        tone: 'primary',
        run: ctrl => ctrl.togglePinView('pin-tab-1')
      }
    ]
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
    keywords: ['dirty', 'badge', 'unsaved', 'updateview', '미저장', '배지'],
    quests: [
      {
        id: 'q15-save',
        text: {
          ko: '미저장 상태(●)인 문서 탭을 저장 완료(dirty: false) 상태로 전환해 보세요.',
          en: 'Mark the dirty document tab as saved (dirty: false).'
        }
      },
      {
        id: 'q15-badge',
        text: {
          ko: 'Diagnostics 탭의 배지 카운트를 런타임에 변경해 보세요.',
          en: 'Update the notification badge count on the Diagnostics tab.'
        }
      }
    ],
    quickActions: [
      {
        id: 'dirty-toggle',
        label: { ko: '문서 저장 완료 (dirty: false)', en: 'Mark Document Saved' },
        tone: 'primary',
        run: ctrl => ctrl.setViewDirty('dirty-doc', false)
      },
      {
        id: 'badge-bump',
        label: { ko: '배지 숫자 업데이트 (99+)', en: 'Set Badge to 99+' },
        tone: 'teal',
        run: ctrl => ctrl.updateView('dirty-problems', { badge: '99+' })
      }
    ]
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
    keywords: ['close', 'guard', 'promise', 'modal', 'confirm', '닫기', '보호'],
    quests: [
      {
        id: 'q16-trigger',
        text: {
          ko: 'Unsaved_Draft.ts 탭의 × 버튼을 눌러 비동기 보호 모달을 띄운 뒤 닫기를 승인해 보세요.',
          en: 'Click × on Unsaved_Draft.ts to open the async confirmation modal and confirm.'
        }
      }
    ],
    quickActions: [
      {
        id: 'guard-try-close',
        label: { ko: '미저장 탭 닫기 시도 (closeView)', en: 'Try Closing Dirty Tab' },
        tone: 'amber',
        run: ctrl => ctrl.closeView('guard-unsaved-doc')
      }
    ]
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
    keywords: ['bulk', 'mru', 'closesavedviews', 'closeotherviews', '일괄닫기'],
    quests: [
      {
        id: 'q17-saved',
        text: {
          ko: '저장된 탭만 일괄 닫기(closeSavedViews)를 실행해 고정 탭과 dirty 탭만 남는지 확인해 보세요.',
          en: 'Run closeSavedViews to see pinned and dirty tabs stay protected.'
        }
      }
    ],
    quickActions: [
      {
        id: 'mru-saved',
        label: { ko: '저장된 탭만 닫기 (closeSavedViews)', en: 'Close Saved Tabs' },
        tone: 'primary',
        run: ctrl => ctrl.closeSavedViews('center')
      },
      {
        id: 'mru-right',
        label: { ko: 'Tab B 우측 닫기 (closeViewsToRight)', en: 'Close Tabs to Right' },
        tone: 'teal',
        run: ctrl => ctrl.closeViewsToRight('center', 'mru-tab-b')
      }
    ]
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
    keywords: ['rendertab', 'custom', 'tab', 'chrome', '커스텀탭'],
    quests: [
      {
        id: 'q18-switch',
        text: {
          ko: '상단 커스텀 탭들을 클릭해 전환하거나 분할하여 커스텀 인디케이터 동작을 확인해 보세요.',
          en: 'Switch or split the custom-rendered tabs to inspect active indicator states.'
        }
      }
    ],
    quickActions: [
      {
        id: 'ctab-split',
        label: { ko: '커스텀 탭 우측 분할', en: 'Split Custom Tab Right' },
        tone: 'primary',
        run: ctrl => ctrl.splitGroup('center', 'horizontal')
      }
    ]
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
    keywords: ['header', 'actions', 'contextmenu', 'duplicate', '우클릭', '헤더'],
    quests: [
      {
        id: 'q19-spawn',
        text: {
          ko: '그룹 헤더 우측의 커스텀 버튼이나 탭 우클릭 메뉴의 커스텀 액션을 실행해 보세요.',
          en: 'Click the custom button in the group header or run a custom right-click menu item.'
        }
      }
    ],
    quickActions: [
      {
        id: 'hcm-dup',
        label: { ko: '단일 탭 그룹 분할 복제 테스트', en: 'Split Single-Tab Group' },
        tone: 'primary',
        run: ctrl => ctrl.splitGroup('right', 'vertical')
      }
    ]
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
    keywords: ['onready', 'controller', 'external', 'focus', 'zen', 'maximize', '외부제어'],
    quests: [
      {
        id: 'q20-move',
        text: {
          ko: '외부 호스트 툴바 버튼을 눌러 포커스 이동 또는 인접 그룹으로 탭 이동을 실행해 보세요.',
          en: 'Use the host toolbar to move focus or send the active tab to an adjacent group.'
        }
      },
      {
        id: 'q20-zen',
        text: {
          ko: '현재 활성 그룹을 전체 스테이지로 Zen 최대화(toggleMaximizeGroup)해 보세요.',
          en: 'Maximize the active group into Zen Mode (toggleMaximizeGroup).'
        }
      }
    ],
    quickActions: [
      {
        id: 'ext-move-right',
        label: { ko: '활성 탭 우측 그룹으로 이동', en: 'Move Active Tab Right' },
        tone: 'primary',
        run: ctrl => ctrl.moveActiveViewToAdjacentGroup('right')
      },
      {
        id: 'ext-zen',
        label: { ko: 'Zen 최대화 토글', en: 'Toggle Zen Maximize' },
        tone: 'teal',
        run: ctrl => ctrl.toggleMaximizeGroup()
      }
    ]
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
    keywords: ['dynamic', 'templateid', 'params', 'registerview', 'spawn', '동적'],
    quests: [
      {
        id: 'q21-spawn',
        text: {
          ko: '탭 생성 버튼을 클릭해 새로운 파라미터 탭 인스턴스를 2개 이상 만들어 보세요.',
          en: 'Create 2 or more parameterized dynamic tab instances.'
        }
      }
    ],
    quickActions: [
      {
        id: 'dyn-quick-spawn',
        label: { ko: '+ 동적 GPU 커널 탭 생성', en: '+ Spawn Dynamic GPU Tab' },
        tone: 'primary',
        run: ctrl => {
          const id = `dyn-gpu-${Date.now().toString(36).slice(-3)}`;
          ctrl.openView(id, {
            templateId: 'dyn-template',
            title: `Kernel_${id.slice(-3).toUpperCase()}.wgsl`,
            badge: 'GPU',
            targetGroupId: 'center',
            params: { kernel: id, workgroupSize: [64, 1, 1], fp16: true }
          });
        }
      }
    ]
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
    keywords: ['zero-unmount', 'portal', 'keep-alive', 'lazy', 'eagermount', '포털'],
    quests: [
      {
        id: 'q22-move',
        text: {
          ko: '좌측 Keep-Alive 탭에 텍스트를 입력한 뒤 우측 그룹이나 플로팅 창으로 옮겨 Mount #1이 유지되는지 확인해 보세요.',
          en: 'Move or float the Keep-Alive tab and verify its timer/input state never resets.'
        }
      }
    ],
    quickActions: [
      {
        id: 'zu-float',
        label: { ko: '플로팅 창으로 분리 (언마운트 0회)', en: 'Float View (0 Unmounts)' },
        tone: 'primary',
        run: ctrl =>
          ctrl.floatView('zu-keepalive-canvas', {
            left: 160,
            top: 80,
            width: 460,
            height: 300
          })
      }
    ]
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
    keywords: ['float', 'floating', 'tear-off', 'alt', 'rollup', '플로팅'],
    quests: [
      {
        id: 'q23-float',
        text: {
          ko: '탭을 Alt+드래그하거나 버튼을 눌러 플로팅 윈도우를 띄워 보세요.',
          en: 'Alt+Drag a tab or click Float to detach a floating window.'
        }
      },
      {
        id: 'q23-rollup',
        text: {
          ko: '플로팅 윈도우 상단 헤더의 접기(Roll-up) 또는 최대화 버튼을 눌러 보세요.',
          en: 'Roll-up (collapse) or maximize an active floating window.'
        }
      }
    ],
    quickActions: [
      {
        id: 'flt-group',
        label: { ko: '우측 그룹 멀티탭 플로팅 (floatGroup)', en: 'Float Multi-Tab Group' },
        tone: 'primary',
        run: ctrl =>
          ctrl.floatGroup('right', {
            left: 180,
            top: 70,
            width: 440,
            height: 280
          })
      },
      {
        id: 'flt-rollup',
        label: { ko: '플로팅 창 Roll-up 접기 토글', en: 'Toggle Roll-up Shade' },
        tone: 'teal',
        run: ctrl => {
          const fg = ctrl.getLayoutState().floatingGroups?.[0];
          if (fg) ctrl.toggleFloatingCollapse(fg.id);
        }
      }
    ]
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
    keywords: ['popout', 'window.open', 'multi-monitor', 'portal', '팝아웃'],
    quests: [
      {
        id: 'q24-popout',
        text: {
          ko: '단일 탭 또는 우측 멀티탭 그룹을 별도 OS 브라우저 창으로 팝아웃해 보세요.',
          en: 'Pop out a single tab or the multi-tab side group into an OS window.'
        }
      }
    ],
    quickActions: [
      {
        id: 'pop-single',
        label: { ko: '단일 탭 OS 팝아웃', en: 'Pop-out Single Tab' },
        tone: 'primary',
        run: ctrl =>
          ctrl.popoutView('pop-monitor-a', { width: 540, height: 380 })
      },
      {
        id: 'pop-group',
        label: { ko: '우측 멀티탭 그룹 OS 팝아웃', en: 'Pop-out Multi-Tab Group' },
        tone: 'teal',
        run: ctrl =>
          ctrl.popoutGroup('right', { width: 620, height: 420 })
      }
    ]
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
    keywords: ['storagekey', 'storageversion', 'localstorage', 'persist', '저장', '영속화'],
    quests: [
      {
        id: 'q25-modify',
        text: {
          ko: '분할선을 드래그하거나 탭을 분할한 뒤 상단 Remount 버튼으로 새로고침 복원을 확인해 보세요.',
          en: 'Resize or split panels, then click Remount in the simulator bar to test reload persistence.'
        }
      }
    ],
    quickActions: [
      {
        id: 'pers-split',
        label: { ko: '에디터 상하 분할 (상태 변경)', en: 'Split Editor Vertically' },
        tone: 'primary',
        run: ctrl => ctrl.splitGroup('center', 'vertical')
      }
    ]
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
    keywords: ['json', 'snapshot', 'export', 'import', 'serialize', '스냅샷', '직렬화'],
    quests: [
      {
        id: 'q26-change',
        text: {
          ko: '패널 내부의 Export JSON으로 스냅샷을 저장한 뒤 레이아웃을 변형하고 Import JSON으로 복원해 보세요.',
          en: 'Export JSON inside the panel, rearrange the layout, and restore via Import JSON.'
        }
      }
    ],
    quickActions: [
      {
        id: 'snap-scramble',
        label: { ko: '우측 그룹 플로팅으로 변형', en: 'Float Right Group' },
        tone: 'primary',
        run: ctrl =>
          ctrl.floatGroup('right', {
            left: 160,
            top: 90,
            width: 420,
            height: 260
          })
      }
    ]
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
    keywords: ['undo', 'redo', 'history', 'alt+z', 'timemachine', '타임머신', '히스토리'],
    quests: [
      {
        id: 'q27-history',
        text: {
          ko: '패널을 분할하거나 접어 히스토리를 생성해 보세요 (canUndoLayout = true).',
          en: 'Split or collapse a group to push a snapshot onto the history stack.'
        }
      },
      {
        id: 'q27-undo',
        text: {
          ko: 'Alt+Z 또는 Undo 버튼을 눌러 직전 레이아웃 상태로 되돌려 보세요 (canRedoLayout = true).',
          en: 'Press Alt+Z or click Undo to revert the layout (canRedoLayout = true).'
        }
      }
    ],
    quickActions: [
      {
        id: 'tm-mutate',
        label: { ko: '1. 우측 분할 생성', en: '1. Split Center Group' },
        tone: 'primary',
        run: ctrl => ctrl.splitGroup('center', 'horizontal')
      },
      {
        id: 'tm-undo',
        label: { ko: '2. Undo (Alt+Z)', en: '2. Undo (Alt+Z)' },
        tone: 'teal',
        run: ctrl => ctrl.undoLayout()
      },
      {
        id: 'tm-redo',
        label: { ko: '3. Redo (Alt+Shift+Z)', en: '3. Redo (Alt+Shift+Z)' },
        tone: 'neutral',
        run: ctrl => ctrl.redoLayout()
      }
    ]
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
    keywords: ['responsive', 'collapse', 'hysteresis', 'mobile', '반응형', '자동축소'],
    quests: [
      {
        id: 'q28-shrink',
        text: {
          ko: '시뮬레이터 바에서 840px 또는 620px 프리셋을 눌러 사이드바가 자동 접히는지 확인해 보세요.',
          en: 'Select 840px or 620px in the width simulator bar to trigger auto-collapse.'
        }
      }
    ],
    quickActions: []
  },
  {
    id: 'step29-themes-i18n',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step29-themes-i18n',
    trackId: 'track6',
    stepBadge: 'STEP 29',
    shortTitle: 'Themes & Localization (ko/en)',
    supportedFrameworks: ['react', 'vue', 'svelte', 'vanilla'],
    title: {
      ko: '다크/라이트 테마 전환 & 한국어/영어 다국어 설정',
      en: 'Dark/Light Themes & Korean/English Localization'
    },
    summary: {
      ko: 'setTheme으로 다크·라이트 테마와 커스텀 색상을 바꾸고, setLocale로 내장 메뉴와 툴팁 언어를 실시간 전환합니다.',
      en: 'Switch Dark/Light themes and custom brand tokens via setTheme, and toggle Korean/English UI labels via setLocale.'
    },
    apiTags: ["setTheme('dark' | 'light')", "setLocale('ko' | 'en')", 'customTheme'],
    keywords: ['theme', 'dark', 'light', 'css', 'locale', 'i18n', '테마', '다국어'],
    quests: [
      {
        id: 'q29-light',
        text: {
          ko: 'Light 테마로 전환해 모든 패널과 쉘 바가 즉시 밝은 테마로 바뀌는지 확인해 보세요.',
          en: 'Switch to the Light theme and verify all panels and chrome adapt immediately.'
        }
      },
      {
        id: 'q29-locale',
        text: {
          ko: '로케일을 EN으로 바꾼 뒤 탭을 우클릭하여 컨텍스트 메뉴 언어를 확인해 보세요.',
          en: 'Switch workbench locale to EN and right-click any tab to inspect localized menus.'
        }
      }
    ],
    quickActions: [
      {
        id: 'thm-light',
        label: { ko: 'Light 테마 적용', en: 'Switch to Light Theme' },
        tone: 'primary',
        run: ctrl => ctrl.setTheme('light')
      },
      {
        id: 'thm-dark',
        label: { ko: 'Dark 테마 적용', en: 'Switch to Dark Theme' },
        tone: 'neutral',
        run: ctrl => ctrl.setTheme('dark')
      },
      {
        id: 'thm-en',
        label: { ko: '내장 UI 영문(EN) 전환', en: 'Set Workbench Locale EN' },
        tone: 'teal',
        run: ctrl => ctrl.setLocale('en')
      }
    ]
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
    keywords: ['resize', '120fps', 'onviewresize', 'a11y', 'keyboard', '접근성', '리사이즈'],
    quests: [
      {
        id: 'q30-stream',
        text: {
          ko: '분할선(Sash)을 드래그하거나 클릭 후 화살표 키(←/→/↑/↓)를 눌러 120fps 리사이즈 스트림을 발생시켜 보세요.',
          en: 'Drag a sash or press Arrow keys on a focused sash to stream 120fps onViewResize events.'
        }
      }
    ],
    quickActions: [
      {
        id: 'rsz-eq',
        label: { ko: '전체 분할 균등 정렬', en: 'Equalize Splits' },
        tone: 'primary',
        run: ctrl => {
          ctrl.equalizeSplit('root');
          ctrl.equalizeSplit('right');
        }
      }
    ]
  }
];

export const CURRICULUM_STEPS: CurriculumStepItem[] = RAW_CURRICULUM_STEPS.map(defineCurriculumStep);
