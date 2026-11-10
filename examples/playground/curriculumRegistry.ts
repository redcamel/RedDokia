import React from 'react';
import type { RedDokiaWorkbenchProps } from 'reddokia';
import type { StepSourceFiles } from './components/CodeInspectorDrawer';
import type {
  CurriculumQuest,
  CurriculumQuickAction,
  LocalizedText
} from './components/TutorialGuideBanner';

import { ShowcaseWebGpuStudioExample } from '../showcase/webgpu-studio';
import webgpuLayoutSchemaRaw from '../showcase/webgpu-studio/layoutSchema.ts?raw';
import webgpuViewsSchemaRaw from '../showcase/webgpu-studio/viewsSchema.ts?raw';
import webgpuPanelsRaw from '../showcase/webgpu-studio/panels.tsx?raw';
import webgpuIndexRaw from '../showcase/webgpu-studio/index.tsx?raw';

import { ShowcaseAiIdeExample } from '../showcase/ai-ide';
import aiIdeLayoutSchemaRaw from '../showcase/ai-ide/layoutSchema.ts?raw';
import aiIdeViewsSchemaRaw from '../showcase/ai-ide/viewsSchema.ts?raw';
import aiIdePanelsRaw from '../showcase/ai-ide/panels.tsx?raw';
import aiIdeIndexRaw from '../showcase/ai-ide/index.tsx?raw';

import { Step01QuickstartExample } from '../tutorial/step01-quickstart';
import s01LayoutRaw from '../tutorial/step01-quickstart/layoutSchema.ts?raw';
import s01ViewsRaw from '../tutorial/step01-quickstart/viewsSchema.ts?raw';
import s01PanelsRaw from '../tutorial/step01-quickstart/panels.tsx?raw';
import s01IndexRaw from '../tutorial/step01-quickstart/index.tsx?raw';

import { Step02BasicSplitExample } from '../tutorial/step02-basic-split';
import s02LayoutRaw from '../tutorial/step02-basic-split/layoutSchema.ts?raw';
import s02ViewsRaw from '../tutorial/step02-basic-split/viewsSchema.ts?raw';
import s02PanelsRaw from '../tutorial/step02-basic-split/panels.tsx?raw';
import s02IndexRaw from '../tutorial/step02-basic-split/index.tsx?raw';

import { Step03NestedCornerExample } from '../tutorial/step03-nested-corner';
import s03LayoutRaw from '../tutorial/step03-nested-corner/layoutSchema.ts?raw';
import s03ViewsRaw from '../tutorial/step03-nested-corner/viewsSchema.ts?raw';
import s03PanelsRaw from '../tutorial/step03-nested-corner/panels.tsx?raw';
import s03IndexRaw from '../tutorial/step03-nested-corner/index.tsx?raw';

import { Step04ConstraintsFixedExample } from '../tutorial/step04-constraints-fixed';
import s04LayoutRaw from '../tutorial/step04-constraints-fixed/layoutSchema.ts?raw';
import s04ViewsRaw from '../tutorial/step04-constraints-fixed/viewsSchema.ts?raw';
import s04PanelsRaw from '../tutorial/step04-constraints-fixed/panels.tsx?raw';
import s04IndexRaw from '../tutorial/step04-constraints-fixed/index.tsx?raw';

import { Step05CenterStageExample } from '../tutorial/step05-center-stage';
import s05LayoutRaw from '../tutorial/step05-center-stage/layoutSchema.ts?raw';
import s05ViewsRaw from '../tutorial/step05-center-stage/viewsSchema.ts?raw';
import s05PanelsRaw from '../tutorial/step05-center-stage/panels.tsx?raw';
import s05IndexRaw from '../tutorial/step05-center-stage/index.tsx?raw';

import { Step06EdgeSlotsExample } from '../tutorial/step06-edge-slots';
import s06LayoutRaw from '../tutorial/step06-edge-slots/layoutSchema.ts?raw';
import s06ViewsRaw from '../tutorial/step06-edge-slots/viewsSchema.ts?raw';
import s06PanelsRaw from '../tutorial/step06-edge-slots/panels.tsx?raw';
import s06IndexRaw from '../tutorial/step06-edge-slots/index.tsx?raw';

import { Step07SlideDrawerExample } from '../tutorial/step07-slide-drawer';
import s07LayoutRaw from '../tutorial/step07-slide-drawer/layoutSchema.ts?raw';
import s07ViewsRaw from '../tutorial/step07-slide-drawer/viewsSchema.ts?raw';
import s07PanelsRaw from '../tutorial/step07-slide-drawer/panels.tsx?raw';
import s07IndexRaw from '../tutorial/step07-slide-drawer/index.tsx?raw';

import { Step08HeaderlessLockedExample } from '../tutorial/step08-headerless-locked';
import s08LayoutRaw from '../tutorial/step08-headerless-locked/layoutSchema.ts?raw';
import s08ViewsRaw from '../tutorial/step08-headerless-locked/viewsSchema.ts?raw';
import s08PanelsRaw from '../tutorial/step08-headerless-locked/panels.tsx?raw';
import s08IndexRaw from '../tutorial/step08-headerless-locked/index.tsx?raw';

import { Step09ShellChromeExample } from '../tutorial/step09-shell-chrome';
import s09LayoutRaw from '../tutorial/step09-shell-chrome/layoutSchema.ts?raw';
import s09ViewsRaw from '../tutorial/step09-shell-chrome/viewsSchema.ts?raw';
import s09PanelsRaw from '../tutorial/step09-shell-chrome/panels.tsx?raw';
import s09IndexRaw from '../tutorial/step09-shell-chrome/index.tsx?raw';

import { Step10CommandPresetsExample } from '../tutorial/step10-command-presets';
import s10LayoutRaw from '../tutorial/step10-command-presets/layoutSchema.ts?raw';
import s10ViewsRaw from '../tutorial/step10-command-presets/viewsSchema.ts?raw';
import s10PanelsRaw from '../tutorial/step10-command-presets/panels.tsx?raw';
import s10IndexRaw from '../tutorial/step10-command-presets/index.tsx?raw';

import { Step11CompassDockingExample } from '../tutorial/step11-compass-docking';
import s11LayoutRaw from '../tutorial/step11-compass-docking/layoutSchema.ts?raw';
import s11ViewsRaw from '../tutorial/step11-compass-docking/viewsSchema.ts?raw';
import s11PanelsRaw from '../tutorial/step11-compass-docking/panels.tsx?raw';
import s11IndexRaw from '../tutorial/step11-compass-docking/index.tsx?raw';

import { Step12PreviewTabExample } from '../tutorial/step12-preview-tab';
import s12LayoutRaw from '../tutorial/step12-preview-tab/layoutSchema.ts?raw';
import s12ViewsRaw from '../tutorial/step12-preview-tab/viewsSchema.ts?raw';
import s12PanelsRaw from '../tutorial/step12-preview-tab/panels.tsx?raw';
import s12IndexRaw from '../tutorial/step12-preview-tab/index.tsx?raw';

import { Step13InlineRenameExample } from '../tutorial/step13-inline-rename';
import s13LayoutRaw from '../tutorial/step13-inline-rename/layoutSchema.ts?raw';
import s13ViewsRaw from '../tutorial/step13-inline-rename/viewsSchema.ts?raw';
import s13PanelsRaw from '../tutorial/step13-inline-rename/panels.tsx?raw';
import s13IndexRaw from '../tutorial/step13-inline-rename/index.tsx?raw';

import { Step14PinnedTabsExample } from '../tutorial/step14-pinned-tabs';
import s14LayoutRaw from '../tutorial/step14-pinned-tabs/layoutSchema.ts?raw';
import s14ViewsRaw from '../tutorial/step14-pinned-tabs/viewsSchema.ts?raw';
import s14PanelsRaw from '../tutorial/step14-pinned-tabs/panels.tsx?raw';
import s14IndexRaw from '../tutorial/step14-pinned-tabs/index.tsx?raw';

import { Step15DirtyBadgeExample } from '../tutorial/step15-dirty-badge';
import s15LayoutRaw from '../tutorial/step15-dirty-badge/layoutSchema.ts?raw';
import s15ViewsRaw from '../tutorial/step15-dirty-badge/viewsSchema.ts?raw';
import s15PanelsRaw from '../tutorial/step15-dirty-badge/panels.tsx?raw';
import s15IndexRaw from '../tutorial/step15-dirty-badge/index.tsx?raw';

import { Step16CloseGuardExample } from '../tutorial/step16-close-guard';
import s16LayoutRaw from '../tutorial/step16-close-guard/layoutSchema.ts?raw';
import s16ViewsRaw from '../tutorial/step16-close-guard/viewsSchema.ts?raw';
import s16PanelsRaw from '../tutorial/step16-close-guard/panels.tsx?raw';
import s16IndexRaw from '../tutorial/step16-close-guard/index.tsx?raw';

import { Step17BulkCloseMruExample } from '../tutorial/step17-bulk-close-mru';
import s17LayoutRaw from '../tutorial/step17-bulk-close-mru/layoutSchema.ts?raw';
import s17ViewsRaw from '../tutorial/step17-bulk-close-mru/viewsSchema.ts?raw';
import s17PanelsRaw from '../tutorial/step17-bulk-close-mru/panels.tsx?raw';
import s17IndexRaw from '../tutorial/step17-bulk-close-mru/index.tsx?raw';

import { Step18CustomTabExample } from '../tutorial/step18-custom-tab';
import s18LayoutRaw from '../tutorial/step18-custom-tab/layoutSchema.ts?raw';
import s18ViewsRaw from '../tutorial/step18-custom-tab/viewsSchema.ts?raw';
import s18PanelsRaw from '../tutorial/step18-custom-tab/panels.tsx?raw';
import s18IndexRaw from '../tutorial/step18-custom-tab/index.tsx?raw';

import { Step19HeaderContextMenuExample } from '../tutorial/step19-header-context-menu';
import s19LayoutRaw from '../tutorial/step19-header-context-menu/layoutSchema.ts?raw';
import s19ViewsRaw from '../tutorial/step19-header-context-menu/viewsSchema.ts?raw';
import s19PanelsRaw from '../tutorial/step19-header-context-menu/panels.tsx?raw';
import s19IndexRaw from '../tutorial/step19-header-context-menu/index.tsx?raw';

import { Step20ExternalControllerExample } from '../tutorial/step20-external-controller';
import s20LayoutRaw from '../tutorial/step20-external-controller/layoutSchema.ts?raw';
import s20ViewsRaw from '../tutorial/step20-external-controller/viewsSchema.ts?raw';
import s20PanelsRaw from '../tutorial/step20-external-controller/panels.tsx?raw';
import s20IndexRaw from '../tutorial/step20-external-controller/index.tsx?raw';

import { Step21DynamicViewsExample } from '../tutorial/step21-dynamic-views';
import s21LayoutRaw from '../tutorial/step21-dynamic-views/layoutSchema.ts?raw';
import s21ViewsRaw from '../tutorial/step21-dynamic-views/viewsSchema.ts?raw';
import s21PanelsRaw from '../tutorial/step21-dynamic-views/panels.tsx?raw';
import s21IndexRaw from '../tutorial/step21-dynamic-views/index.tsx?raw';

import { Step22ZeroUnmountExample } from '../tutorial/step22-zero-unmount';
import s22LayoutRaw from '../tutorial/step22-zero-unmount/layoutSchema.ts?raw';
import s22ViewsRaw from '../tutorial/step22-zero-unmount/viewsSchema.ts?raw';
import s22PanelsRaw from '../tutorial/step22-zero-unmount/panels.tsx?raw';
import s22IndexRaw from '../tutorial/step22-zero-unmount/index.tsx?raw';

import { Step23FloatingWindowsExample } from '../tutorial/step23-floating-windows';
import s23LayoutRaw from '../tutorial/step23-floating-windows/layoutSchema.ts?raw';
import s23ViewsRaw from '../tutorial/step23-floating-windows/viewsSchema.ts?raw';
import s23PanelsRaw from '../tutorial/step23-floating-windows/panels.tsx?raw';
import s23IndexRaw from '../tutorial/step23-floating-windows/index.tsx?raw';

import { Step24PopoutPortalExample } from '../tutorial/step24-popout-portal';
import s24LayoutRaw from '../tutorial/step24-popout-portal/layoutSchema.ts?raw';
import s24ViewsRaw from '../tutorial/step24-popout-portal/viewsSchema.ts?raw';
import s24PanelsRaw from '../tutorial/step24-popout-portal/panels.tsx?raw';
import s24IndexRaw from '../tutorial/step24-popout-portal/index.tsx?raw';

import { Step25AutoPersistenceExample } from '../tutorial/step25-auto-persistence';
import s25LayoutRaw from '../tutorial/step25-auto-persistence/layoutSchema.ts?raw';
import s25ViewsRaw from '../tutorial/step25-auto-persistence/viewsSchema.ts?raw';
import s25PanelsRaw from '../tutorial/step25-auto-persistence/panels.tsx?raw';
import s25IndexRaw from '../tutorial/step25-auto-persistence/index.tsx?raw';

import { Step26JsonSnapshotExample } from '../tutorial/step26-json-snapshot';
import s26LayoutRaw from '../tutorial/step26-json-snapshot/layoutSchema.ts?raw';
import s26ViewsRaw from '../tutorial/step26-json-snapshot/viewsSchema.ts?raw';
import s26PanelsRaw from '../tutorial/step26-json-snapshot/panels.tsx?raw';
import s26IndexRaw from '../tutorial/step26-json-snapshot/index.tsx?raw';

import { Step27TimeMachineExample } from '../tutorial/step27-time-machine';
import s27LayoutRaw from '../tutorial/step27-time-machine/layoutSchema.ts?raw';
import s27ViewsRaw from '../tutorial/step27-time-machine/viewsSchema.ts?raw';
import s27PanelsRaw from '../tutorial/step27-time-machine/panels.tsx?raw';
import s27IndexRaw from '../tutorial/step27-time-machine/index.tsx?raw';

import { Step28ResponsiveCollapseExample } from '../tutorial/step28-responsive-collapse';
import s28LayoutRaw from '../tutorial/step28-responsive-collapse/layoutSchema.ts?raw';
import s28ViewsRaw from '../tutorial/step28-responsive-collapse/viewsSchema.ts?raw';
import s28PanelsRaw from '../tutorial/step28-responsive-collapse/panels.tsx?raw';
import s28IndexRaw from '../tutorial/step28-responsive-collapse/index.tsx?raw';

import { Step29ThemesI18nExample } from '../tutorial/step29-themes-i18n';
import s29LayoutRaw from '../tutorial/step29-themes-i18n/layoutSchema.ts?raw';
import s29ViewsRaw from '../tutorial/step29-themes-i18n/viewsSchema.ts?raw';
import s29PanelsRaw from '../tutorial/step29-themes-i18n/panels.tsx?raw';
import s29IndexRaw from '../tutorial/step29-themes-i18n/index.tsx?raw';

import { Step30ResizeA11yExample } from '../tutorial/step30-resize-a11y';
import s30LayoutRaw from '../tutorial/step30-resize-a11y/layoutSchema.ts?raw';
import s30ViewsRaw from '../tutorial/step30-resize-a11y/viewsSchema.ts?raw';
import s30PanelsRaw from '../tutorial/step30-resize-a11y/panels.tsx?raw';
import s30IndexRaw from '../tutorial/step30-resize-a11y/index.tsx?raw';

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
  Component: React.ComponentType<Partial<RedDokiaWorkbenchProps>>;
  files: StepSourceFiles;
}

export interface CurriculumTrackMeta {
  id: TrackId;
  category: ExampleCategory;
  title: string;
}

function findGroupInNode(node: any, groupId: string): any | null {
  if (!node) return null;
  if (node.type === 'group' && node.id === groupId) return node;
  if (Array.isArray(node.children)) {
    for (let i = 0; i < node.children.length; i++) {
      const found = findGroupInNode(node.children[i], groupId);
      if (found) return found;
    }
  }
  return null;
}

function hasAnyCollapsedGroup(node: any): boolean {
  if (!node) return false;
  if (node.type === 'group' && node.collapsed) return true;
  if (Array.isArray(node.children)) {
    for (let i = 0; i < node.children.length; i++) {
      if (hasAnyCollapsedGroup(node.children[i])) return true;
    }
  }
  return false;
}

function countAllGroups(node: any): number {
  if (!node) return 0;
  if (node.type === 'group') return 1;
  let total = 0;
  if (Array.isArray(node.children)) {
    for (let i = 0; i < node.children.length; i++) {
      total += countAllGroups(node.children[i]);
    }
  }
  return total;
}

function countAllViewsInTree(node: any): number {
  if (!node) return 0;
  if (node.type === 'group') {
    return Array.isArray(node.views) ? node.views.length : 0;
  }
  let total = 0;
  if (Array.isArray(node.children)) {
    for (let i = 0; i < node.children.length; i++) {
      total += countAllViewsInTree(node.children[i]);
    }
  }
  return total;
}

export const CURRICULUM_TRACKS: CurriculumTrackMeta[] = [
  {
    id: 'showcase',
    category: 'showcase',
    title: 'Production Showcases'
  },
  {
    id: 'track1',
    category: 'tutorial',
    title: 'Track 1 · Getting Started & Core Grid'
  },
  {
    id: 'track2',
    category: 'tutorial',
    title: 'Track 2 · Workbench Shell & Chrome'
  },
  {
    id: 'track3',
    category: 'tutorial',
    title: 'Track 3 · Docking UX & Tab Lifecycle'
  },
  {
    id: 'track4',
    category: 'tutorial',
    title: 'Track 4 · Customization & External Control'
  },
  {
    id: 'track5',
    category: 'tutorial',
    title: 'Track 5 · Portal, Floating & Multi-Monitor'
  },
  {
    id: 'track6',
    category: 'tutorial',
    title: 'Track 6 · Persistence, History & Telemetry'
  }
];

export const CURRICULUM_STEPS: CurriculumStepItem[] = [
  // =========================================================================
  // SHOWCASES (2)
  // =========================================================================
  {
    id: 'showcase-webgpu-studio',
    category: 'showcase',
    folderPath: 'examples/showcase/webgpu-studio',
    trackId: 'showcase',
    stepBadge: 'STUDIO 3D',
    shortTitle: 'WebGPU 3D & Shader Studio',
    title: {
      ko: 'WebGPU 3D 엔진 & WGSL 셰이더 스튜디오',
      en: 'WebGPU 3D Engine & WGSL Shader Studio'
    },
    summary: {
      ko: '60fps 실시간 3D 뷰포트, Zero-Unmount 포털, Slide-Over 하단 드로어, 동적 WGSL 탭 스포닝을 통합한 프로덕션 3D 툴 쇼케이스입니다.',
      en: 'Production 3D studio combining a 60fps viewport, Zero-Unmount portals, Slide-Over bottom drawer, and dynamic WGSL tab spawning.'
    },
    apiTags: ['Zero-Unmount', 'edgeDrawerSlots', 'renderGroupHeaderActions'],
    keywords: ['showcase', 'webgpu', '3d', 'studio', 'shader', 'drawer', 'float'],
    quests: [],
    quickActions: [],
    Component: ShowcaseWebGpuStudioExample,
    files: {
      layoutSchemaTs: webgpuLayoutSchemaRaw,
      viewsSchemaTs: webgpuViewsSchemaRaw,
      panelsTsx: webgpuPanelsRaw,
      indexTsx: webgpuIndexRaw
    }
  },
  {
    id: 'showcase-ai-ide',
    category: 'showcase',
    folderPath: 'examples/showcase/ai-ide',
    trackId: 'showcase',
    stepBadge: 'AI IDE',
    shortTitle: 'Next-Gen AI Code IDE',
    title: {
      ko: '차세대 AI 코드 IDE 워크벤치',
      en: 'Next-Gen AI Code IDE Workbench'
    },
    summary: {
      ko: '파일 트리 이탤릭 프리뷰 탭, F2 인라인 이름 변경, 우측 AI Copilot 오버레이 드로어, 커스텀 탭 밑줄을 결합한 AI IDE 쇼케이스입니다.',
      en: 'AI IDE showcase integrating Explorer italic preview tabs, F2 inline rename, right AI Copilot slide-over drawer, and custom tab chrome.'
    },
    apiTags: ['preview', 'renamable', 'renderTab', 'edgeDrawerSlots'],
    keywords: ['showcase', 'ai', 'ide', 'preview', 'rename', 'f2', 'copilot'],
    quests: [],
    quickActions: [],
    Component: ShowcaseAiIdeExample,
    files: {
      layoutSchemaTs: aiIdeLayoutSchemaRaw,
      viewsSchemaTs: aiIdeViewsSchemaRaw,
      panelsTsx: aiIdePanelsRaw,
      indexTsx: aiIdeIndexRaw
    }
  },

  // =========================================================================
  // TRACK 1 · Getting Started & Core Grid (STEP 01 ~ 05)
  // =========================================================================
  {
    id: 'step01-quickstart',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step01-quickstart',
    trackId: 'track1',
    stepBadge: 'STEP 01',
    shortTitle: 'Quickstart (Zero-Config 2-Panel)',
    title: {
      ko: '최소 구성 입문 — Zero-Config 자동 스타일 & 2-패널 구동',
      en: 'Minimal Quickstart — Zero-Config Styles & 2-Panel Setup'
    },
    summary: {
      ko: '별도 CSS 파일 import 없이 RedDokiaWorkbench와 선언적 views + defaultLayout 주입만으로 코어 스타일이 자동 장착되며 120fps 도킹 그리드가 즉시 구동됩니다.',
      en: 'No manual CSS import needed — RedDokiaWorkbench auto-injects its scoped styles and boots a 120fps docking grid from views + defaultLayout.'
    },
    apiTags: ['RedDokiaWorkbench', 'views', 'defaultLayout'],
    keywords: ['quickstart', 'hello', 'install', 'zero-config', '입문', '설치'],
    quests: [
      {
        id: 'q1-resize',
        text: {
          ko: '중앙 분할선(Sash)을 좌우로 드래그해 패널 크기를 조절해 보세요.',
          en: 'Drag the center sash left or right to resize both panels.'
        },
        check: ctx => ctx.resizeCount > 0 || ctx.layoutChangeCount > 0
      },
      {
        id: 'q1-split',
        text: {
          ko: '우측 탭을 드래그하거나 상단 우측 분할 아이콘을 눌러 3분할을 만들어 보세요.',
          en: 'Drag a tab or click the group split action to create 3 groups.'
        },
        check: ctx =>
          Boolean(ctx.layoutState && countAllGroups(ctx.layoutState.rootGrid) >= 3)
      }
    ],
    quickActions: [
      {
        id: 'qs-split-right',
        label: { ko: '우측 그룹 분할', en: 'Split Right Group' },
        tone: 'primary',
        run: ctrl => ctrl.splitGroup('qs-right', 'vertical')
      }
    ],
    Component: Step01QuickstartExample,
    files: {
      layoutSchemaTs: s01LayoutRaw,
      viewsSchemaTs: s01ViewsRaw,
      panelsTsx: s01PanelsRaw,
      indexTsx: s01IndexRaw
    }
  },
  {
    id: 'step02-basic-split',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step02-basic-split',
    trackId: 'track1',
    stepBadge: 'STEP 02',
    shortTitle: 'Row / Col Split & Equalize',
    title: {
      ko: '가로(row) · 세로(col) 분할 & Sash 더블클릭 균등 배분',
      en: 'Row / Col Split & Double-Click Sash Equalize'
    },
    summary: {
      ko: "type: 'row'(좌우)와 type: 'col'(상하) 노드를 조합해 원하는 비율(weight)로 분할하며, 분할선(Sash) 더블클릭 또는 equalizeSplit()으로 자식 크기를 즉시 균등 배분합니다.",
      en: "Combine type: 'row' and type: 'col' nodes with weight ratios, and double-click any sash or call equalizeSplit() to equalize sibling sizes."
    },
    apiTags: ["type: 'row' | 'col'", 'weight', 'equalizeSplit(splitId)'],
    keywords: ['row', 'col', 'split', 'equalize', '분할', '균등'],
    quests: [
      {
        id: 'q2-drag',
        text: {
          ko: '가로 또는 세로 분할선(Sash)을 드래그하여 비율을 변경해 보세요.',
          en: 'Drag either the vertical or horizontal sash to change panel ratios.'
        },
        check: ctx => ctx.resizeCount > 0
      },
      {
        id: 'q2-equalize',
        text: {
          ko: '분할선을 더블클릭하거나 50:50 균등 배분 액션을 실행해 보세요.',
          en: 'Double-click a sash or run Equalize 50:50 to balance sibling panels.'
        },
        check: ctx =>
          ctx.quickActionIdsTriggered.has('eq-root') ||
          Boolean(
            ctx.layoutState &&
              ctx.layoutState.rootGrid.children.length === 2 &&
              Math.abs(
                ctx.layoutState.rootGrid.children[0].size -
                  ctx.layoutState.rootGrid.children[1].size
              ) <= 1
          )
      }
    ],
    quickActions: [
      {
        id: 'eq-root',
        label: { ko: '좌/우 50:50 균등 분할', en: 'Equalize Root 50:50' },
        tone: 'primary',
        run: ctrl => ctrl.equalizeSplit('basic-root')
      },
      {
        id: 'eq-col',
        label: { ko: '우측 상/하 균등 분할', en: 'Equalize Right Col' },
        tone: 'teal',
        run: ctrl => ctrl.equalizeSplit('basic-right-col')
      }
    ],
    Component: Step02BasicSplitExample,
    files: {
      layoutSchemaTs: s02LayoutRaw,
      viewsSchemaTs: s02ViewsRaw,
      panelsTsx: s02PanelsRaw,
      indexTsx: s02IndexRaw
    }
  },
  {
    id: 'step03-nested-corner',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step03-nested-corner',
    trackId: 'track1',
    stepBadge: 'STEP 03',
    shortTitle: '2×2 Nested Grid & 2D Corner (+)',
    title: {
      ko: '2×2 중첩 쿼드 그리드 & 2D 십자(+) 코너 동시 리사이즈',
      en: '2×2 Quad Grid & 2D Orthogonal Corner (+) Resize'
    },
    summary: {
      ko: '수평 Sash와 수직 Sash가 만나는 중심 교차점에 14×14px 2D 코너 핸들(+)이 자동 생성되어, 한 번의 대각선 드래그로 4개 뷰포트를 120fps로 동시에 리사이즈합니다.',
      en: 'Where horizontal and vertical sashes intersect, a 14×14px 2D corner handle (+) lets you resize all 4 quadrants simultaneously in a single diagonal drag.'
    },
    apiTags: ['2D Corner Sash (+)', 'SashIntersectionGeometry', 'Quad Grid'],
    keywords: ['nested', 'quad', 'corner', 'intersection', '코너', '중첩'],
    quests: [
      {
        id: 'q3-corner',
        text: {
          ko: '정중앙 십자(+) 교차점에 마우스를 올려 대각선으로 4개 패널을 동시에 리사이즈해 보세요.',
          en: 'Drag the center (+) intersection diagonally to resize all 4 panels at once.'
        },
        check: ctx => ctx.resizeCount > 2
      },
      {
        id: 'q3-swap',
        text: {
          ko: 'NW 패널과 SE 패널의 탭을 서로 맞바꾸거나 드래그해 이동시켜 보세요.',
          en: 'Swap NW and SE quadrants or drag a tab across quadrants.'
        },
        check: ctx =>
          ctx.quickActionIdsTriggered.has('quad-swap') || ctx.layoutChangeCount > 1
      }
    ],
    quickActions: [
      {
        id: 'quad-swap',
        label: { ko: 'NW ↔ SE 대각 스왑', en: 'Swap NW ↔ SE' },
        tone: 'primary',
        run: ctrl => ctrl.swapGroups('quad-nw', 'quad-se')
      },
      {
        id: 'quad-eq',
        label: { ko: '4분할 정중앙 정렬', en: 'Equalize All Quadrants' },
        tone: 'teal',
        run: ctrl => {
          ctrl.equalizeSplit('quad-root');
          ctrl.equalizeSplit('quad-left-col');
          ctrl.equalizeSplit('quad-right-col');
        }
      }
    ],
    Component: Step03NestedCornerExample,
    files: {
      layoutSchemaTs: s03LayoutRaw,
      viewsSchemaTs: s03ViewsRaw,
      panelsTsx: s03PanelsRaw,
      indexTsx: s03IndexRaw
    }
  },
  {
    id: 'step04-constraints-fixed',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step04-constraints-fixed',
    trackId: 'track1',
    stepBadge: 'STEP 04',
    shortTitle: 'Constraints, Fixed & Snap',
    title: {
      ko: '크기 제약(min/max) · 고정 픽셀(fixed) 사이드바 · 스냅 접기(snap)',
      en: 'Size Constraints (min/max), Fixed-Pixel Sidebar & Snap-to-Close'
    },
    summary: {
      ko: '2-Pass 클램핑으로 minSize/maxSize를 보장하며, fixed: true 사이드바는 컨테이너 창 크기가 변해도 현재 픽셀 폭(220px)을 유지합니다. snap: true 패널은 끝까지 밀면 0px로 자동 접힙니다.',
      en: '2-Pass clamping enforces minSize/maxSize, fixed: true preserves exact pixel width during window resizes, and snap: true collapses panels cleanly at half-minSize.'
    },
    apiTags: ['minSize / maxSize', 'fixed: true', 'snap: true'],
    keywords: ['minsize', 'maxsize', 'fixed', 'snap', 'constraint', '고정', '스냅'],
    quests: [
      {
        id: 'q4-snap',
        text: {
          ko: '분할선을 끝까지 밀거나 버튼을 눌러 snap 패널을 접음(Collapse) 상태로 전환해 보세요.',
          en: 'Drag a sash past its snap threshold or toggle collapse on a snap sidebar.'
        },
        check: ctx =>
          Boolean(ctx.layoutState && hasAnyCollapsedGroup(ctx.layoutState.rootGrid))
      },
      {
        id: 'q4-width',
        text: {
          ko: '상단 컨테이너 폭 슬라이더를 조절해 fixed: true 좌측 패널이 220px을 고정 유지하는지 확인해 보세요.',
          en: 'Adjust the container width simulator bar to see fixed: true hold 220px.'
        },
        check: ctx => ctx.resizeCount > 0
      }
    ],
    quickActions: [
      {
        id: 'const-toggle-left',
        label: { ko: '좌측 Fixed 패널 접기/펼치기', en: 'Toggle Fixed Sidebar' },
        tone: 'primary',
        run: ctrl => ctrl.toggleGroupCollapse('const-fixed-left')
      },
      {
        id: 'const-toggle-right',
        label: { ko: '우측 Snap 패널 접기/펼치기', en: 'Toggle Snap Inspector' },
        tone: 'teal',
        run: ctrl => ctrl.toggleGroupCollapse('const-snap-right')
      }
    ],
    Component: Step04ConstraintsFixedExample,
    files: {
      layoutSchemaTs: s04LayoutRaw,
      viewsSchemaTs: s04ViewsRaw,
      panelsTsx: s04PanelsRaw,
      indexTsx: s04IndexRaw
    }
  },
  {
    id: 'step05-center-stage',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step05-center-stage',
    trackId: 'track1',
    stepBadge: 'STEP 05',
    shortTitle: 'CenterStage & renderEmptyCenter',
    title: {
      ko: '보호된 CenterStage 불변성 · Auto-Prune · 빈 스테이지 웰컴 화면',
      en: 'Protected CenterStage, Auto-Prune & renderEmptyCenter Welcome'
    },
    summary: {
      ko: '일반 그룹은 마지막 탭이 닫히면 트리에서 즉시 제거(Auto-Prune)되지만, centerStage: true 그룹은 모든 탭을 닫아도 영역이 유지되며 renderEmptyCenter 커스텀 웰컴 UI를 표시합니다.',
      en: 'Normal groups auto-prune when empty, whereas centerStage: true stays alive and renders your custom renderEmptyCenter welcome screen.'
    },
    apiTags: ['centerStage: true', 'renderEmptyCenter', 'Auto-Prune'],
    keywords: ['centerstage', 'empty', 'welcome', 'prune', '보호', '웰컴'],
    quests: [
      {
        id: 'q5-prune',
        text: {
          ko: '좌측 일반 그룹의 탭 2개를 모두 닫아 그룹이 자동 소멸(Auto-Prune)되는지 확인해 보세요.',
          en: 'Close both tabs in the left group to watch it auto-prune from the tree.'
        },
        check: ctx =>
          Boolean(
            ctx.layoutState &&
              !findGroupInNode(ctx.layoutState.rootGrid, 'cs-ephemeral-group')
          )
      },
      {
        id: 'q5-empty-center',
        text: {
          ko: '중앙 CenterStage의 모든 탭을 닫아 renderEmptyCenter 커스텀 웰컴 화면을 띄워 보세요.',
          en: 'Close all CenterStage tabs to reveal the custom renderEmptyCenter screen.'
        },
        check: ctx => {
          const g = ctx.layoutState
            ? findGroupInNode(ctx.layoutState.rootGrid, 'cs-main-stage')
            : null;
          return Boolean(g && g.views.length === 0);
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
        run: ctrl => ctrl.closeAllViews('cs-main-stage')
      },
      {
        id: 'cs-reopen',
        label: { ko: '문서 다시 열기', en: 'Reopen Document' },
        tone: 'teal',
        run: ctrl => ctrl.openView('cs-doc-1', 'cs-main-stage')
      }
    ],
    Component: Step05CenterStageExample,
    files: {
      layoutSchemaTs: s05LayoutRaw,
      viewsSchemaTs: s05ViewsRaw,
      panelsTsx: s05PanelsRaw,
      indexTsx: s05IndexRaw
    }
  },

  // =========================================================================
  // TRACK 2 · Workbench Shell & Chrome (STEP 06 ~ 10)
  // =========================================================================
  {
    id: 'step06-edge-slots',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step06-edge-slots',
    trackId: 'track2',
    stepBadge: 'STEP 06',
    shortTitle: '5-Corner EdgeBar Slots',
    title: {
      ko: '5-Corner 외곽 슬롯 (left-top/bottom · right-top/bottom · bottom)',
      en: '5-Corner EdgeBar Slots (JetBrains / VS Code Rail Mapping)'
    },
    summary: {
      ko: '그룹에 edgeSlot 속성만 부여하면 좌/우 외곽 EdgeBar 스트라이프 및 하단 상태바 토글 아이콘과 양방향으로 자동 바인딩됩니다.',
      en: 'Assigning edgeSlot to a group automatically binds it to the left/right EdgeBar rails and bottom dock toggles.'
    },
    apiTags: ['edgeSlot (5 Corners)', 'toggleEdgeSlot(slot)', 'toggleLeftColumn()'],
    keywords: ['edgeslot', 'sidebar', 'rail', 'bottom', '슬롯', '사이드바'],
    quests: [
      {
        id: 'q6-toggle-slot',
        text: {
          ko: '좌/우 외곽 레일(EdgeBar)의 아이콘을 클릭해 개별 슬롯을 접거나 펼쳐 보세요.',
          en: 'Click an icon on the left or right EdgeBar rail to collapse/expand a slot.'
        },
        check: ctx =>
          Boolean(ctx.layoutState && hasAnyCollapsedGroup(ctx.layoutState.rootGrid))
      },
      {
        id: 'q6-dock-edge',
        text: {
          ko: '탭을 드래그하여 다른 외곽 EdgeBar 슬롯 위로 이동시켜 도킹해 보세요.',
          en: 'Drag a tab onto another EdgeBar slot or toggle the bottom terminal slot.'
        },
        check: ctx =>
          ctx.quickActionIdsTriggered.has('edge-toggle-bot') ||
          ctx.layoutChangeCount >= 2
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
    ],
    Component: Step06EdgeSlotsExample,
    files: {
      layoutSchemaTs: s06LayoutRaw,
      viewsSchemaTs: s06ViewsRaw,
      panelsTsx: s06PanelsRaw,
      indexTsx: s06IndexRaw
    }
  },
  {
    id: 'step07-slide-drawer',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step07-slide-drawer',
    trackId: 'track2',
    stepBadge: 'STEP 07',
    shortTitle: 'Slide-Over Overlay Drawer',
    title: {
      ko: 'Slide-Over 오버레이 드로어 (CenterStage 0px 레이아웃 시프트)',
      en: 'Slide-Over Overlay Drawer (0px CenterStage Layout Shift)'
    },
    summary: {
      ko: 'edgeDrawerSlots로 지정된 슬롯은 그리드를 밀어내지 않고 부드러운 오버레이 드로어로 열려, 중앙 3D 캔버스/에디터의 픽셀 너비가 단 1px도 흔들리지 않습니다.',
      en: 'Slots in edgeDrawerSlots open as floating slide-over drawers on top of the stage, causing 0px resize reflow on CenterStage.'
    },
    apiTags: ['edgeDrawerSlots', 'toggleEdgeSlotDrawer(slot)', 'isEdgeSlotDrawer'],
    keywords: ['drawer', 'slide-over', 'overlay', '드로어', '오버레이'],
    quests: [
      {
        id: 'q7-open-drawer',
        text: {
          ko: '좌/우 EdgeBar 아이콘을 눌러 드로어를 열고 중앙 뷰포트 폭이 변하지 않는지 확인해 보세요.',
          en: 'Open a drawer from the EdgeBar and verify CenterStage width stays unchanged.'
        },
        check: ctx => ctx.layoutChangeCount > 0
      },
      {
        id: 'q7-mode-switch',
        text: {
          ko: '드로어 헤더의 핀 아이콘 또는 아래 버튼으로 Grid Push ↔ Slide-Over 모드를 전환해 보세요.',
          en: 'Switch right-top between Slide-Over Drawer and docked Grid Push mode.'
        },
        check: ctx =>
          Boolean(
            ctx.layoutState &&
              ctx.layoutState.edgeDrawerSlots &&
              ctx.layoutState.edgeDrawerSlots['right-top'] === false
          )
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
    ],
    Component: Step07SlideDrawerExample,
    files: {
      layoutSchemaTs: s07LayoutRaw,
      viewsSchemaTs: s07ViewsRaw,
      panelsTsx: s07PanelsRaw,
      indexTsx: s07IndexRaw
    }
  },
  {
    id: 'step08-headerless-locked',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step08-headerless-locked',
    trackId: 'track2',
    stepBadge: 'STEP 08',
    shortTitle: 'Headerless & Locked Groups',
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
        },
        check: ctx => {
          const g = ctx.layoutState
            ? findGroupInNode(ctx.layoutState.rootGrid, 'hl-kiosk-group')
            : null;
          return Boolean(g && g.showHeader !== false);
        }
      },
      {
        id: 'q8-unlock',
        text: {
          ko: '우측 그룹의 잠금(locked)을 해제한 뒤 좌측 탭을 드래그하여 병합해 보세요.',
          en: 'Unlock the right group so tabs can be dropped or split freely.'
        },
        check: ctx => {
          const g = ctx.layoutState
            ? findGroupInNode(ctx.layoutState.rootGrid, 'hl-kiosk-group')
            : null;
          return Boolean(g && g.locked === false);
        }
      }
    ],
    quickActions: [
      {
        id: 'hl-unlock-show',
        label: { ko: '우측 헤더 표시 + 잠금 해제', en: 'Show Header & Unlock' },
        tone: 'primary',
        run: ctrl =>
          ctrl.setGroupOptions('hl-kiosk-group', {
            showHeader: true,
            locked: false
          })
      },
      {
        id: 'hl-lock-hide',
        label: { ko: '다시 키오스크 잠금 모드', en: 'Re-Lock Headerless Kiosk' },
        tone: 'amber',
        run: ctrl =>
          ctrl.setGroupOptions('hl-kiosk-group', {
            showHeader: false,
            locked: true
          })
      }
    ],
    Component: Step08HeaderlessLockedExample,
    files: {
      layoutSchemaTs: s08LayoutRaw,
      viewsSchemaTs: s08ViewsRaw,
      panelsTsx: s08PanelsRaw,
      indexTsx: s08IndexRaw
    }
  },
  {
    id: 'step09-shell-chrome',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step09-shell-chrome',
    trackId: 'track2',
    stepBadge: 'STEP 09',
    shortTitle: 'Full Shell & Custom Bar Slots',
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
        },
        check: ctx => Boolean(ctx.layoutState?.maximizedGroupId)
      },
      {
        id: 'q9-theme',
        text: {
          ko: '워크벤치 TopBar 우측의 테마 아이콘을 클릭해 Light/Dark 테마를 전환해 보세요.',
          en: 'Toggle Light/Dark theme from the built-in TopBar theme button.'
        },
        check: ctx => Boolean(ctx.layoutState && ctx.layoutState.themeId !== 'dark')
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
    ],
    Component: Step09ShellChromeExample,
    files: {
      layoutSchemaTs: s09LayoutRaw,
      viewsSchemaTs: s09ViewsRaw,
      panelsTsx: s09PanelsRaw,
      indexTsx: s09IndexRaw
    }
  },
  {
    id: 'step10-command-presets',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step10-command-presets',
    trackId: 'track2',
    stepBadge: 'STEP 10',
    shortTitle: 'Command Palette & Presets',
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
        },
        check: ctx => ctx.quickActionIdsTriggered.has('cmd-open')
      },
      {
        id: 'q10-switch-preset',
        text: {
          ko: '팔레트나 상단 Layout 메뉴에서 다른 레이아웃 프리셋을 선택해 전환해 보세요.',
          en: 'Apply a workspace preset from the Command Palette or Layout menu.'
        },
        check: ctx =>
          Boolean(
            ctx.initialLayoutSig &&
              ctx.currentLayoutSig &&
              ctx.initialLayoutSig !== ctx.currentLayoutSig
          )
      }
    ],
    quickActions: [
      {
        id: 'cmd-open',
        label: { ko: '커맨드 팔레트 열기 (Ctrl+K)', en: 'Open Command Palette' },
        tone: 'primary',
        run: ctrl => ctrl.openCommandPalette()
      }
    ],
    Component: Step10CommandPresetsExample,
    files: {
      layoutSchemaTs: s10LayoutRaw,
      viewsSchemaTs: s10ViewsRaw,
      panelsTsx: s10PanelsRaw,
      indexTsx: s10IndexRaw
    }
  },

  // =========================================================================
  // TRACK 3 · Docking UX & Tab Lifecycle (STEP 11 ~ 17)
  // =========================================================================
  {
    id: 'step11-compass-docking',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step11-compass-docking',
    trackId: 'track3',
    stepBadge: 'STEP 11',
    shortTitle: '5-Zone Compass & Group Swap',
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
        },
        check: ctx => ctx.layoutChangeCount > 0 && !ctx.quickActionIdsTriggered.has('cmp-swap')
      },
      {
        id: 'q11-swap',
        text: {
          ko: '그룹 헤더 여백을 반대편으로 드래그하거나 swapGroups 액션으로 두 그룹을 맞바꿔 보세요.',
          en: 'Swap both groups via header drag-drop or swapGroups().'
        },
        check: ctx =>
          ctx.quickActionIdsTriggered.has('cmp-swap') || ctx.layoutChangeCount >= 2
      }
    ],
    quickActions: [
      {
        id: 'cmp-swap',
        label: { ko: '좌/우 그룹 1:1 스왑', en: 'Swap Left ↔ Right Groups' },
        tone: 'primary',
        run: ctrl => ctrl.swapGroups('compass-group-alpha', 'compass-group-beta')
      },
      {
        id: 'cmp-root-bot',
        label: { ko: '탭을 최하단 Root-Edge로 도킹', en: 'Dock Tab to Root Bottom' },
        tone: 'teal',
        run: ctrl => ctrl.dockViewToRootEdge('compass-tab-2', 'bottom')
      }
    ],
    Component: Step11CompassDockingExample,
    files: {
      layoutSchemaTs: s11LayoutRaw,
      viewsSchemaTs: s11ViewsRaw,
      panelsTsx: s11PanelsRaw,
      indexTsx: s11IndexRaw
    }
  },
  {
    id: 'step12-preview-tab',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step12-preview-tab',
    trackId: 'track3',
    stepBadge: 'STEP 12',
    shortTitle: 'Italic Preview Tab Lifecycle',
    title: {
      ko: '이탤릭 임시 프리뷰 탭(preview: true) 교체 및 정규 탭 승격',
      en: 'Italic Preview Tab Replacement & Permanent Promotion'
    },
    summary: {
      ko: '파일 트리를 탐색할 때 탭이 무한 증식하지 않도록 preview: true 탭은 기존 프리뷰 슬롯을 대체하며, 탭 더블클릭이나 promotePreviewView() 호출 시 정규 영구 탭으로 승격됩니다.',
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
        },
        check: ctx => ctx.layoutChangeCount > 0
      },
      {
        id: 'q12-promote',
        text: {
          ko: '이탤릭 프리뷰 탭을 더블클릭하거나 승격 버튼을 눌러 정규 탭으로 고정해 보세요.',
          en: 'Double-click the italic preview tab or click Promote to keep it open.'
        },
        check: ctx => {
          const rv = ctx.layoutState?.runtimeViews;
          if (!rv) return false;
          return Object.values(rv).some(p => p && p.preview === false);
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
          const g = findGroupInNode(st.rootGrid, 'prev-editor-stage');
          if (g?.activeViewId) ctrl.promotePreviewView(g.activeViewId);
        }
      }
    ],
    Component: Step12PreviewTabExample,
    files: {
      layoutSchemaTs: s12LayoutRaw,
      viewsSchemaTs: s12ViewsRaw,
      panelsTsx: s12PanelsRaw,
      indexTsx: s12IndexRaw
    }
  },
  {
    id: 'step13-inline-rename',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step13-inline-rename',
    trackId: 'track3',
    stepBadge: 'STEP 13',
    shortTitle: 'Inline Tab Rename (F2)',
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
        },
        check: ctx => {
          const rv = ctx.layoutState?.runtimeViews;
          if (!rv) return false;
          return Object.values(rv).some(p => Boolean(p?.title));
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
    ],
    Component: Step13InlineRenameExample,
    files: {
      layoutSchemaTs: s13LayoutRaw,
      viewsSchemaTs: s13ViewsRaw,
      panelsTsx: s13PanelsRaw,
      indexTsx: s13IndexRaw
    }
  },
  {
    id: 'step14-pinned-tabs',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step14-pinned-tabs',
    trackId: 'track3',
    stepBadge: 'STEP 14',
    shortTitle: 'Pinned Tabs & Wheel Scroll',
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
        },
        check: ctx => {
          const rv = ctx.layoutState?.runtimeViews;
          if (!rv) return false;
          return Object.values(rv).some(p => typeof p?.pinned === 'boolean');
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
    ],
    Component: Step14PinnedTabsExample,
    files: {
      layoutSchemaTs: s14LayoutRaw,
      viewsSchemaTs: s14ViewsRaw,
      panelsTsx: s14PanelsRaw,
      indexTsx: s14IndexRaw
    }
  },
  {
    id: 'step15-dirty-badge',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step15-dirty-badge',
    trackId: 'track3',
    stepBadge: 'STEP 15',
    shortTitle: 'Dirty Dot (●) & Live Badges',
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
        },
        check: ctx =>
          ctx.layoutState?.runtimeViews?.['dirty-doc']?.dirty === false
      },
      {
        id: 'q15-badge',
        text: {
          ko: 'Diagnostics 탭의 배지 카운트를 런타임에 변경해 보세요.',
          en: 'Update the notification badge count on the Diagnostics tab.'
        },
        check: ctx =>
          ctx.layoutState?.runtimeViews?.['dirty-problems']?.badge !== undefined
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
    ],
    Component: Step15DirtyBadgeExample,
    files: {
      layoutSchemaTs: s15LayoutRaw,
      viewsSchemaTs: s15ViewsRaw,
      panelsTsx: s15PanelsRaw,
      indexTsx: s15IndexRaw
    }
  },
  {
    id: 'step16-close-guard',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step16-close-guard',
    trackId: 'track3',
    stepBadge: 'STEP 16',
    shortTitle: 'Async Close Guard (Promise)',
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
        },
        check: ctx =>
          Boolean(
            ctx.layoutState &&
              countAllViewsInTree(ctx.layoutState.rootGrid) < 2
          )
      }
    ],
    quickActions: [
      {
        id: 'guard-try-close',
        label: { ko: '미저장 탭 닫기 시도 (closeView)', en: 'Try Closing Dirty Tab' },
        tone: 'amber',
        run: ctrl => ctrl.closeView('guard-unsaved-doc')
      }
    ],
    Component: Step16CloseGuardExample,
    files: {
      layoutSchemaTs: s16LayoutRaw,
      viewsSchemaTs: s16ViewsRaw,
      panelsTsx: s16PanelsRaw,
      indexTsx: s16IndexRaw
    }
  },
  {
    id: 'step17-bulk-close-mru',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step17-bulk-close-mru',
    trackId: 'track3',
    stepBadge: 'STEP 17',
    shortTitle: 'Bulk Close & MRU Focus',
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
        },
        check: ctx =>
          Boolean(
            ctx.layoutState &&
              countAllViewsInTree(ctx.layoutState.rootGrid) <= 3
          )
      }
    ],
    quickActions: [
      {
        id: 'mru-saved',
        label: { ko: '저장된 탭만 닫기 (closeSavedViews)', en: 'Close Saved Tabs' },
        tone: 'primary',
        run: ctrl => ctrl.closeSavedViews('mru-group')
      },
      {
        id: 'mru-right',
        label: { ko: 'Tab B 우측 닫기 (closeViewsToRight)', en: 'Close Tabs to Right' },
        tone: 'teal',
        run: ctrl => ctrl.closeViewsToRight('mru-group', 'mru-tab-b')
      }
    ],
    Component: Step17BulkCloseMruExample,
    files: {
      layoutSchemaTs: s17LayoutRaw,
      viewsSchemaTs: s17ViewsRaw,
      panelsTsx: s17PanelsRaw,
      indexTsx: s17IndexRaw
    }
  },

  // =========================================================================
  // TRACK 4 · Customization & External Control (STEP 18 ~ 21)
  // =========================================================================
  {
    id: 'step18-custom-tab',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step18-custom-tab',
    trackId: 'track4',
    stepBadge: 'STEP 18',
    shortTitle: 'Custom Tab Renderer (renderTab)',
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
        },
        check: ctx => ctx.layoutChangeCount > 0
      }
    ],
    quickActions: [
      {
        id: 'ctab-split',
        label: { ko: '커스텀 탭 우측 분할', en: 'Split Custom Tab Right' },
        tone: 'primary',
        run: ctrl => ctrl.splitGroup('ctab-stage', 'horizontal')
      }
    ],
    Component: Step18CustomTabExample,
    files: {
      layoutSchemaTs: s18LayoutRaw,
      viewsSchemaTs: s18ViewsRaw,
      panelsTsx: s18PanelsRaw,
      indexTsx: s18IndexRaw
    }
  },
  {
    id: 'step19-header-context-menu',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step19-header-context-menu',
    trackId: 'track4',
    stepBadge: 'STEP 19',
    shortTitle: 'Header Actions & Context Menu',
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
        },
        check: ctx => ctx.layoutChangeCount > 0
      }
    ],
    quickActions: [
      {
        id: 'hcm-dup',
        label: { ko: '단일 탭 그룹 분할 복제 테스트', en: 'Split Single-Tab Group' },
        tone: 'primary',
        run: ctrl => ctrl.splitGroup('hcm-right', 'vertical')
      }
    ],
    Component: Step19HeaderContextMenuExample,
    files: {
      layoutSchemaTs: s19LayoutRaw,
      viewsSchemaTs: s19ViewsRaw,
      panelsTsx: s19PanelsRaw,
      indexTsx: s19IndexRaw
    }
  },
  {
    id: 'step20-external-controller',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step20-external-controller',
    trackId: 'track4',
    stepBadge: 'STEP 20',
    shortTitle: 'External Controller & Zen Mode',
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
        },
        check: ctx => ctx.layoutChangeCount > 0
      },
      {
        id: 'q20-zen',
        text: {
          ko: '현재 활성 그룹을 전체 스테이지로 Zen 최대화(toggleMaximizeGroup)해 보세요.',
          en: 'Maximize the active group into Zen Mode (toggleMaximizeGroup).'
        },
        check: ctx => Boolean(ctx.layoutState?.maximizedGroupId)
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
    ],
    Component: Step20ExternalControllerExample,
    files: {
      layoutSchemaTs: s20LayoutRaw,
      viewsSchemaTs: s20ViewsRaw,
      panelsTsx: s20PanelsRaw,
      indexTsx: s20IndexRaw
    }
  },
  {
    id: 'step21-dynamic-views',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step21-dynamic-views',
    trackId: 'track4',
    stepBadge: 'STEP 21',
    shortTitle: 'Dynamic Views & Params',
    title: {
      ko: '런타임 무제한 동적 탭 생성 (templateId · params · registerView)',
      en: 'Unlimited Runtime Dynamic Views (templateId, params & registerView)'
    },
    summary: {
      ko: '사전 등록된 단일 뷰 템플릿(templateId)에 서로 다른 params 페이로드를 주입하거나 registerView()를 호출하여 런타임에 파일·노드·엔티티별 동적 탭을 무제한 생성합니다.',
      en: 'Spawn unlimited parameterized tab instances at runtime from a reusable templateId or register brand-new views dynamically via registerView().'
    },
    apiTags: ['openView(id, { templateId, params })', 'registerView(spec)'],
    keywords: ['dynamic', 'templateid', 'params', 'registerview', 'spawn', '동적'],
    quests: [
      {
        id: 'q21-spawn',
        text: {
          ko: '동적 스포너 버튼을 클릭해 새로운 파라미터 탭 인스턴스를 2개 이상 생성해 보세요.',
          en: 'Spawn 2 or more parameterized dynamic tab instances.'
        },
        check: ctx =>
          Boolean(
            ctx.layoutState &&
              countAllViewsInTree(ctx.layoutState.rootGrid) >= 4
          )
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
            targetGroupId: 'dyn-stage',
            params: { kernel: id, workgroupSize: [64, 1, 1], fp16: true }
          });
        }
      }
    ],
    Component: Step21DynamicViewsExample,
    files: {
      layoutSchemaTs: s21LayoutRaw,
      viewsSchemaTs: s21ViewsRaw,
      panelsTsx: s21PanelsRaw,
      indexTsx: s21IndexRaw
    }
  },

  // =========================================================================
  // TRACK 5 · Portal, Floating & Multi-Monitor (STEP 22 ~ 24)
  // =========================================================================
  {
    id: 'step22-zero-unmount',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step22-zero-unmount',
    trackId: 'track5',
    stepBadge: 'STEP 22',
    shortTitle: 'Zero-Unmount & Lazy/Eager Mount',
    title: {
      ko: 'Zero-Unmount 포털 Keep-Alive & Lazy / Eager 마운트 전략',
      en: 'Zero-Unmount Portal Keep-Alive & Lazy vs Eager Mounting'
    },
    summary: {
      ko: '모든 뷰는 영구 React Portal Host에서 단 1회만 마운트되므로 탭을 다른 그룹으로 옮기거나 플로팅 창으로 떼어내도 WebGPU 컨텍스트·타이머·입력 상태가 언마운트 0회로 보존됩니다.',
      en: 'Views mount once inside a persistent React Portal Host: dragging across splits or tearing off to floating windows triggers 0 DOM unmounts.'
    },
    apiTags: ['DOM Unmount = 0', 'Lazy Mount (Default)', 'eagerMount: true'],
    keywords: ['zero-unmount', 'portal', 'keep-alive', 'lazy', 'eagermount', '포털'],
    quests: [
      {
        id: 'q22-move',
        text: {
          ko: '좌측 Keep-Alive 탭에 텍스트를 입력한 뒤 우측 그룹이나 플로팅 창으로 옮겨 Mount #1이 유지되는지 확인해 보세요.',
          en: 'Move or float the Keep-Alive tab and verify its timer/input state never resets.'
        },
        check: ctx =>
          Boolean(
            (ctx.layoutState?.floatingGroups?.length ?? 0) > 0 ||
              ctx.layoutChangeCount > 0
          )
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
    ],
    Component: Step22ZeroUnmountExample,
    files: {
      layoutSchemaTs: s22LayoutRaw,
      viewsSchemaTs: s22ViewsRaw,
      panelsTsx: s22PanelsRaw,
      indexTsx: s22IndexRaw
    }
  },
  {
    id: 'step23-floating-windows',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step23-floating-windows',
    trackId: 'track5',
    stepBadge: 'STEP 23',
    shortTitle: 'Floating Windows & Roll-up',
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
        },
        check: ctx => (ctx.layoutState?.floatingGroups?.length ?? 0) > 0
      },
      {
        id: 'q23-rollup',
        text: {
          ko: '플로팅 윈도우 상단 헤더의 접기(Roll-up) 또는 최대화 버튼을 눌러 보세요.',
          en: 'Roll-up (collapse) or maximize an active floating window.'
        },
        check: ctx =>
          Boolean(
            ctx.layoutState?.floatingGroups?.some(
              fg => fg.collapsed || fg.maximized
            )
          )
      }
    ],
    quickActions: [
      {
        id: 'flt-group',
        label: { ko: '우측 그룹 멀티탭 플로팅 (floatGroup)', en: 'Float Multi-Tab Group' },
        tone: 'primary',
        run: ctrl =>
          ctrl.floatGroup('flt-tool-dock', {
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
    ],
    Component: Step23FloatingWindowsExample,
    files: {
      layoutSchemaTs: s23LayoutRaw,
      viewsSchemaTs: s23ViewsRaw,
      panelsTsx: s23PanelsRaw,
      indexTsx: s23IndexRaw
    }
  },
  {
    id: 'step24-popout-portal',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step24-popout-portal',
    trackId: 'track5',
    stepBadge: 'STEP 24',
    shortTitle: 'Multi-Monitor OS Pop-out',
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
        },
        check: ctx =>
          Boolean(ctx.controller && ctx.controller.getPopoutViewIds().length > 0) ||
          ctx.quickActionIdsTriggered.has('pop-group')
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
          ctrl.popoutGroup('pop-side-group', { width: 620, height: 420 })
      }
    ],
    Component: Step24PopoutPortalExample,
    files: {
      layoutSchemaTs: s24LayoutRaw,
      viewsSchemaTs: s24ViewsRaw,
      panelsTsx: s24PanelsRaw,
      indexTsx: s24IndexRaw
    }
  },

  // =========================================================================
  // TRACK 6 · Persistence, History & Telemetry (STEP 25 ~ 30)
  // =========================================================================
  {
    id: 'step25-auto-persistence',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step25-auto-persistence',
    trackId: 'track6',
    stepBadge: 'STEP 25',
    shortTitle: 'Auto Persistence & storageVersion',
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
        },
        check: ctx => ctx.resizeCount > 0 || ctx.layoutChangeCount > 0
      }
    ],
    quickActions: [
      {
        id: 'pers-split',
        label: { ko: '에디터 상하 분할 (상태 변경)', en: 'Split Editor Vertically' },
        tone: 'primary',
        run: ctrl => ctrl.splitGroup('pers-center', 'vertical')
      }
    ],
    Component: Step25AutoPersistenceExample,
    files: {
      layoutSchemaTs: s25LayoutRaw,
      viewsSchemaTs: s25ViewsRaw,
      panelsTsx: s25PanelsRaw,
      indexTsx: s25IndexRaw
    }
  },
  {
    id: 'step26-json-snapshot',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step26-json-snapshot',
    trackId: 'track6',
    stepBadge: 'STEP 26',
    shortTitle: 'JSON Snapshot Export / Import',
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
        },
        check: ctx => ctx.layoutChangeCount > 0 || ctx.resizeCount > 0
      }
    ],
    quickActions: [
      {
        id: 'snap-scramble',
        label: { ko: '우측 그룹 플로팅으로 변형', en: 'Float Right Group' },
        tone: 'primary',
        run: ctrl =>
          ctrl.floatGroup('snap-right', {
            left: 160,
            top: 90,
            width: 420,
            height: 260
          })
      }
    ],
    Component: Step26JsonSnapshotExample,
    files: {
      layoutSchemaTs: s26LayoutRaw,
      viewsSchemaTs: s26ViewsRaw,
      panelsTsx: s26PanelsRaw,
      indexTsx: s26IndexRaw
    }
  },
  {
    id: 'step27-time-machine',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step27-time-machine',
    trackId: 'track6',
    stepBadge: 'STEP 27',
    shortTitle: 'Layout Time-Machine (Alt+Z)',
    title: {
      ko: '30단계 링 버퍼 레이아웃 타임머신 (Alt+Z Undo / Alt+Shift+Z Redo)',
      en: '30-Step Ring-Buffer Layout Time-Machine (Alt+Z Undo / Redo)'
    },
    summary: {
      ko: '분할, 도킹, 패널 접기, 플로팅 등 모든 구조적 변경이 30단계 고정 크기 Ring Buffer에 자동 기록되어 Alt+Z / Alt+Shift+Z 단축키로 즉시 되돌리거나 재실행할 수 있습니다.',
      en: 'Every structural layout mutation is recorded in a 30-step Ring Buffer, enabling instant Alt+Z Undo and Alt+Shift+Z Redo time-travel.'
    },
    apiTags: ['undoLayout() / Alt+Z', 'redoLayout()', 'canUndoLayout', 'canRedoLayout'],
    keywords: ['undo', 'redo', 'history', 'alt+z', 'timemachine', '타임머신', '히스토리'],
    quests: [
      {
        id: 'q27-history',
        text: {
          ko: '패널을 분할하거나 접어 히스토리를 생성해 보세요 (canUndoLayout = true).',
          en: 'Split or collapse a group to push a snapshot onto the history stack.'
        },
        check: ctx => Boolean(ctx.controller?.canUndoLayout())
      },
      {
        id: 'q27-undo',
        text: {
          ko: 'Alt+Z 또는 Undo 버튼을 눌러 직전 레이아웃 상태로 되돌려 보세요 (canRedoLayout = true).',
          en: 'Press Alt+Z or click Undo to revert the layout (canRedoLayout = true).'
        },
        check: ctx => Boolean(ctx.controller?.canRedoLayout())
      }
    ],
    quickActions: [
      {
        id: 'tm-mutate',
        label: { ko: '1. 우측 분할 생성', en: '1. Split Center Group' },
        tone: 'primary',
        run: ctrl => ctrl.splitGroup('tm-center', 'horizontal')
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
    ],
    Component: Step27TimeMachineExample,
    files: {
      layoutSchemaTs: s27LayoutRaw,
      viewsSchemaTs: s27ViewsRaw,
      panelsTsx: s27PanelsRaw,
      indexTsx: s27IndexRaw
    }
  },
  {
    id: 'step28-responsive-collapse',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step28-responsive-collapse',
    trackId: 'track6',
    stepBadge: 'STEP 28',
    shortTitle: 'Responsive Auto-Collapse',
    title: {
      ko: '반응형 자동 축소 엔진 (우선순위 폴딩 & +32px 히스테리시스 복원)',
      en: 'Responsive Auto-Collapse Engine (+32px Anti-Flicker Hysteresis)'
    },
    summary: {
      ko: '컨테이너 폭이 좁아지면 우측(<920px) → 좌측(<680px) → 하단(<480px) 순서로 외곽 패널을 자동 접어 CenterStage를 보호하고, 다시 넓어질 때 +32px 히스테리시스 여유 폭을 거쳐 떨림 없이 자동 복원합니다.',
      en: 'Automatically folds right (<920px) → left (<680px) → bottom (<480px) sidebars to protect CenterStage, restoring smoothly with +32px hysteresis.'
    },
    apiTags: ['responsiveCollapse', 'ResponsiveCollapsePolicy', 'hysteresisPx: 32'],
    keywords: ['responsive', 'collapse', 'hysteresis', 'mobile', '반응형', '자동축소'],
    quests: [
      {
        id: 'q28-shrink',
        text: {
          ko: '시뮬레이터 바에서 840px 또는 620px 프리셋을 눌러 사이드바가 자동 접히는지 확인해 보세요.',
          en: 'Select 840px or 620px in the width simulator bar to trigger auto-collapse.'
        },
        check: ctx =>
          Boolean(ctx.layoutState && hasAnyCollapsedGroup(ctx.layoutState.rootGrid))
      }
    ],
    quickActions: [],
    Component: Step28ResponsiveCollapseExample,
    files: {
      layoutSchemaTs: s28LayoutRaw,
      viewsSchemaTs: s28ViewsRaw,
      panelsTsx: s28PanelsRaw,
      indexTsx: s28IndexRaw
    }
  },
  {
    id: 'step29-themes-i18n',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step29-themes-i18n',
    trackId: 'track6',
    stepBadge: 'STEP 29',
    shortTitle: 'CSS Themes & i18n (ko/en)',
    title: {
      ko: 'Zero-Bleed CSS 테마 아키텍처 (--rd-*) & 런타임 다국어(ko / en)',
      en: 'Zero-Bleed CSS Themes (--rd-*) & Runtime i18n (ko / en)'
    },
    summary: {
      ko: '모든 스타일은 .reddokia-root 스코프 내부로 격리되어 호스트 앱을 오염시키지 않으며, setTheme으로 다크/라이트 테마를, setLocale로 컨텍스트 메뉴·팔레트·툴팁 언어를 실시간 전환합니다.',
      en: 'Styles are strictly scoped to .reddokia-root with zero global bleed; switch Dark/Light themes via setTheme and built-in UI language via setLocale.'
    },
    apiTags: ["setTheme('dark' | 'light')", "setLocale('ko' | 'en')", 'customTheme'],
    keywords: ['theme', 'dark', 'light', 'css', 'locale', 'i18n', '테마', '다국어'],
    quests: [
      {
        id: 'q29-light',
        text: {
          ko: 'Light 테마로 전환해 모든 패널과 쉘 바가 즉시 밝은 테마로 바뀌는지 확인해 보세요.',
          en: 'Switch to the Light theme and verify all panels and chrome adapt immediately.'
        },
        check: ctx => ctx.layoutState?.themeId === 'light'
      },
      {
        id: 'q29-locale',
        text: {
          ko: '로케일을 EN으로 바꾼 뒤 탭을 우클릭하여 컨텍스트 메뉴 언어를 확인해 보세요.',
          en: 'Switch workbench locale to EN and right-click any tab to inspect localized menus.'
        },
        check: ctx => ctx.controller?.getLocale() === 'en'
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
    ],
    Component: Step29ThemesI18nExample,
    files: {
      layoutSchemaTs: s29LayoutRaw,
      viewsSchemaTs: s29ViewsRaw,
      panelsTsx: s29PanelsRaw,
      indexTsx: s29IndexRaw
    }
  },
  {
    id: 'step30-resize-a11y',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step30-resize-a11y',
    trackId: 'track6',
    stepBadge: 'STEP 30',
    shortTitle: '120fps Resize & Sash A11y',
    title: {
      ko: '120fps Zero-Allocation onViewResize 스트림 & 키보드 Sash 접근성',
      en: '120fps Zero-Allocation onViewResize Stream & WAI-ARIA Sash A11y'
    },
    summary: {
      ko: 'Sash 드래그 중 React 리렌더링 없이 120fps로 onViewResize 이벤트를 브로드캐스트하여 WebGPU/WebGL 뷰포트 해상도를 즉시 동기화하며, 분할선 포커스 후 화살표/Home/End/Enter 키보드 리사이즈를 완벽 지원합니다.',
      en: 'Broadcasts 120fps onViewResize events during sash drags with zero React re-renders, alongside full WAI-ARIA keyboard sash navigation.'
    },
    apiTags: ['onViewResize(event)', 'Zero-Allocation', 'WAI-ARIA separator'],
    keywords: ['resize', '120fps', 'onviewresize', 'a11y', 'keyboard', '접근성', '리사이즈'],
    quests: [
      {
        id: 'q30-stream',
        text: {
          ko: '분할선(Sash)을 드래그하거나 클릭 후 화살표 키(←/→/↑/↓)를 눌러 120fps 리사이즈 스트림을 발생시켜 보세요.',
          en: 'Drag a sash or press Arrow keys on a focused sash to stream 120fps onViewResize events.'
        },
        check: ctx => ctx.resizeCount > 0
      }
    ],
    quickActions: [
      {
        id: 'rsz-eq',
        label: { ko: '전체 분할 균등 정렬', en: 'Equalize Splits' },
        tone: 'primary',
        run: ctrl => {
          ctrl.equalizeSplit('rsz-root');
          ctrl.equalizeSplit('rsz-right-col');
        }
      }
    ],
    Component: Step30ResizeA11yExample,
    files: {
      layoutSchemaTs: s30LayoutRaw,
      viewsSchemaTs: s30ViewsRaw,
      panelsTsx: s30PanelsRaw,
      indexTsx: s30IndexRaw
    }
  }
];
