// VitePress symmetric dual-locale configuration (/en/ and /ko/) with dynamic GitHub Pages base support.
import path from 'node:path';
import { defineConfig, type DefaultTheme } from 'vitepress';

const rootBase = (process.env.REDDOKIA_BASE || '/').replace(/\/?$/, '/');
const customOutDir = process.env.REDDOKIA_DOCS_OUTDIR
  ? path.resolve(import.meta.dirname, '../..', process.env.REDDOKIA_DOCS_OUTDIR)
  : undefined;

function buildSidebar(prefix: '/en' | '/ko', isKo: boolean): DefaultTheme.SidebarItem[] {
  const p = prefix;
  return [
    {
      text: isKo ? '핵심 아키텍처 & 가이드' : 'Architecture & Guides',
      items: [
        {
          text: isKo ? '1. 웹 IDE 레이아웃 핵심 개념' : '1. Web IDE Layout Concepts',
          link: `${p}/01_WEB_IDE_LAYOUT_CONCEPTS`
        },
        {
          text: isKo ? '2. 코어 엔진 아키텍처 명세' : '2. Core Engine Architecture',
          link: `${p}/02_CORE_ENGINE_ARCHITECTURE_SPEC`
        },
        {
          text: isKo ? '3. 시작하기 및 API 가이드' : '3. Getting Started & API Guide',
          link: `${p}/03_GETTING_STARTED_AND_API_GUIDE`
        }
      ]
    },
    {
      text: isKo ? 'API: 컴포넌트 & 컨트롤러' : 'API: Components & Controller',
      collapsed: false,
      items: [
        { text: isKo ? '전체 API 목차 (Overview)' : 'API Overview', link: `${p}/api/` },
        { text: 'RedDokiaWorkbench', link: `${p}/api/variables/RedDokiaWorkbench` },
        { text: 'RedDokiaGrid', link: `${p}/api/variables/RedDokiaGrid` },
        { text: 'RedDokiaWorkbenchProps', link: `${p}/api/interfaces/RedDokiaWorkbenchProps` },
        { text: 'RedDokiaController', link: `${p}/api/interfaces/RedDokiaController` },
        { text: 'RedDokiaViewSpec', link: `${p}/api/interfaces/RedDokiaViewSpec` },
        { text: 'RedDokiaViewRenderProps', link: `${p}/api/interfaces/RedDokiaViewRenderProps` },
        { text: 'RedDokiaResizeEvent', link: `${p}/api/interfaces/RedDokiaResizeEvent` },
        { text: 'RedDokiaEmptyCenterRenderProps', link: `${p}/api/interfaces/RedDokiaEmptyCenterRenderProps` },
        { text: 'ViewIcon', link: `${p}/api/functions/ViewIcon` }
      ]
    },
    {
      text: isKo ? 'API: 레이아웃 트리 & 테마' : 'API: Layout Tree & Themes',
      collapsed: false,
      items: [
        { text: 'RedDokiaLayoutState', link: `${p}/api/interfaces/RedDokiaLayoutState` },
        { text: 'RedDokiaLayoutPreset', link: `${p}/api/interfaces/RedDokiaLayoutPreset` },
        { text: 'SplitNode', link: `${p}/api/interfaces/SplitNode` },
        { text: 'GroupNode', link: `${p}/api/interfaces/GroupNode` },
        { text: 'NodeConstraints', link: `${p}/api/interfaces/NodeConstraints` },
        { text: 'RedDokiaTheme', link: `${p}/api/interfaces/RedDokiaTheme` },
        { text: 'RedDokiaCommandItem', link: `${p}/api/interfaces/RedDokiaCommandItem` },
        { text: 'REDDOKIA_THEMES', link: `${p}/api/variables/REDDOKIA_THEMES` }
      ]
    },
    {
      text: isKo ? 'API: 코어 엔진 (Zero-Allocation)' : 'API: Core Engine (Zero-Allocation)',
      collapsed: false,
      items: [
        { text: 'solveLayoutGeometry', link: `${p}/api/functions/solveLayoutGeometry` },
        { text: 'createSolvedGeometryBuffer', link: `${p}/api/functions/createSolvedGeometryBuffer` },
        { text: 'SolvedGeometry', link: `${p}/api/interfaces/SolvedGeometry` },
        { text: 'hitTestDockTarget', link: `${p}/api/functions/hitTestDockTarget` },
        { text: 'createDockHitTargetBuffer', link: `${p}/api/functions/createDockHitTargetBuffer` },
        { text: 'DockHitTarget', link: `${p}/api/interfaces/DockHitTarget` }
      ]
    },
    {
      text: isKo ? 'API: 트리 연산 함수 (TreeOps)' : 'API: Tree Operations (TreeOps)',
      collapsed: true,
      items: [
        { text: 'compileLayoutSchema', link: `${p}/api/functions/compileLayoutSchema` },
        { text: 'getEffectiveMinSize', link: `${p}/api/functions/getEffectiveMinSize` },
        { text: 'getEffectiveMaxSize', link: `${p}/api/functions/getEffectiveMaxSize` },
        { text: 'normalizeTree', link: `${p}/api/functions/normalizeTree` },
        { text: 'dockViewToTargetInTree', link: `${p}/api/functions/dockViewToTargetInTree` },
        { text: 'dockViewToEdgeSlotInTree', link: `${p}/api/functions/dockViewToEdgeSlotInTree` },
        { text: 'dockViewToRootEdgeInTree', link: `${p}/api/functions/dockViewToRootEdgeInTree` },
        { text: 'openViewInDocumentGroupInTree', link: `${p}/api/functions/openViewInDocumentGroupInTree` },
        { text: 'closeViewByIdInTree', link: `${p}/api/functions/closeViewByIdInTree` },
        { text: 'closeOtherViewsInGroupInTree', link: `${p}/api/functions/closeOtherViewsInGroupInTree` },
        { text: 'closeViewsToRightInGroupInTree', link: `${p}/api/functions/closeViewsToRightInGroupInTree` },
        { text: 'closeSavedViewsInGroupInTree', link: `${p}/api/functions/closeSavedViewsInGroupInTree` },
        { text: 'closeAllViewsInGroupInTree', link: `${p}/api/functions/closeAllViewsInGroupInTree` },
        { text: 'reorderGroupViewInTree', link: `${p}/api/functions/reorderGroupViewInTree` },
        { text: 'toggleEdgeSlotInTree', link: `${p}/api/functions/toggleEdgeSlotInTree` },
        { text: 'equalizeSplitChildrenInTree', link: `${p}/api/functions/equalizeSplitChildrenInTree` },
        { text: 'reconcileRestoredTree', link: `${p}/api/functions/reconcileRestoredTree` }
      ]
    }
  ];
}

export default defineConfig({
  base: `${rootBase}docs/`,
  outDir: customOutDir,
  title: 'RedDokia',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${rootBase}favicon.svg` }]
  ],
  themeConfig: {
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/redcamel/RedDokia' }
    ]
  },
  locales: {
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      description: 'Modern Docking Layout Engine for Web Workspaces',
      themeConfig: {
        nav: [
          { text: 'Docs Home', link: '/en/' },
          { text: 'Architecture', link: '/en/01_WEB_IDE_LAYOUT_CONCEPTS' },
          { text: 'Getting Started', link: '/en/03_GETTING_STARTED_AND_API_GUIDE' },
          { text: 'API Reference', link: '/en/api/' },
          { text: 'Live Examples', link: `${rootBase}examples/`, target: '_self' },
          { text: 'Main Home', link: rootBase, target: '_self' }
        ],
        sidebar: buildSidebar('/en', false),
        outline: {
          level: [2, 3],
          label: 'On this page'
        },
        docFooter: {
          prev: 'Previous page',
          next: 'Next page'
        }
      }
    },
    ko: {
      label: '한국어',
      lang: 'ko-KR',
      link: '/ko/',
      description: '전문가용 웹 워크스페이스를 위한 도킹 레이아웃 엔진',
      themeConfig: {
        nav: [
          { text: '문서 홈', link: '/ko/' },
          { text: '가이드 & 아키텍처', link: '/ko/01_WEB_IDE_LAYOUT_CONCEPTS' },
          { text: '시작하기', link: '/ko/03_GETTING_STARTED_AND_API_GUIDE' },
          { text: 'API 레퍼런스', link: '/ko/api/' },
          { text: '라이브 예제', link: `${rootBase}examples/`, target: '_self' },
          { text: '메인 홈', link: rootBase, target: '_self' }
        ],
        sidebar: buildSidebar('/ko', true),
        outline: {
          level: [2, 3],
          label: '목차'
        },
        docFooter: {
          prev: '이전 문서',
          next: '다음 문서'
        }
      }
    }
  }
});
