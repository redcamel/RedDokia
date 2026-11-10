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
      text: isKo ? '시작하기' : 'Getting Started',
      collapsed: false,
      items: [
        { text: isKo ? '개요' : 'Overview', link: `${p}/` },
        { text: isKo ? '설치 및 빠른 시작' : 'Quick Start', link: `${p}/guide/quick-start` }
      ]
    },
    {
      text: isKo ? '레이아웃 & 패널' : 'Layout & Panels',
      collapsed: false,
      items: [
        {
          text: isKo ? '분할 그리드 & 크기 제약' : 'Splits & Constraints',
          link: `${p}/guide/splits-and-constraints`
        },
        {
          text: isKo ? '패널 뷰 & 탭 제어' : 'Views & Tabs',
          link: `${p}/guide/views-and-tabs`
        },
        {
          text: isKo ? '사이드 슬롯 & 드로어' : 'Edge Slots & Drawers',
          link: `${p}/guide/edge-slots-and-drawers`
        },
        {
          text: isKo ? '플로팅 & 멀티 모니터 팝아웃' : 'Floating & Popout',
          link: `${p}/guide/floating-and-popout`
        }
      ]
    },
    {
      text: isKo ? '제어 & 커스터마이징' : 'Control & Customization',
      collapsed: false,
      items: [
        {
          text: isKo ? '워크벤치 쉘 & 커맨드' : 'Workbench Shell & Commands',
          link: `${p}/guide/workbench-shell`
        },
        {
          text: isKo ? '컨트롤러 · 저장 · 리사이즈' : 'Controller & Persistence',
          link: `${p}/guide/controller-and-persistence`
        },
        {
          text: isKo ? '테마 & 다국어' : 'Theming & Localization',
          link: `${p}/guide/theming-and-i18n`
        },
        {
          text: isKo ? '단축키 & 접근성' : 'Shortcuts & Accessibility',
          link: `${p}/guide/shortcuts-and-a11y`
        }
      ]
    },
    {
      text: isKo ? '심화 & 레퍼런스' : 'Deep Dive & Reference',
      collapsed: false,
      items: [
        { text: isKo ? '엔진 아키텍처' : 'Architecture', link: `${p}/guide/architecture` },
        { text: isKo ? 'API 레퍼런스 목차' : 'API Overview', link: `${p}/api/` }
      ]
    },
    {
      text: isKo ? 'API: 컴포넌트 & 컨트롤러' : 'API: Components & Controller',
      collapsed: true,
      items: [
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
      collapsed: true,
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
      text: isKo ? 'API: 코어 엔진' : 'API: Core Engine',
      collapsed: true,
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
      text: isKo ? 'API: 트리 연산 함수' : 'API: Tree Operations',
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
    siteTitle: false,
    logo: {
      dark: '/logo-dark.svg',
      light: '/logo-light.svg',
      alt: 'RedDokia'
    },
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
          { text: 'Guide', link: '/en/', activeMatch: '^/en/(index|guide/)' },
          { text: 'Quick Start', link: '/en/guide/quick-start' },
          { text: 'API Reference', link: '/en/api/', activeMatch: '^/en/api/' },
          { text: 'Examples', link: `${rootBase}examples/`, target: '_self' },
          { text: 'Home', link: rootBase, target: '_self' }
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
          { text: '가이드', link: '/ko/', activeMatch: '^/ko/(index|guide/)' },
          { text: '빠른 시작', link: '/ko/guide/quick-start' },
          { text: 'API 레퍼런스', link: '/ko/api/', activeMatch: '^/ko/api/' },
          { text: '라이브 예제', link: `${rootBase}examples/`, target: '_self' },
          { text: '홈', link: rootBase, target: '_self' }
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
