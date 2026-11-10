import path from 'node:path';
import { defineConfig } from 'vitepress';

const rootBase = (process.env.REDDOKIA_BASE || '/').replace(/\/?$/, '/');
const customOutDir = process.env.REDDOKIA_DOCS_OUTDIR
  ? path.resolve(import.meta.dirname, '../..', process.env.REDDOKIA_DOCS_OUTDIR)
  : undefined;

export default defineConfig({
  base: `${rootBase}docs/`,
  outDir: customOutDir,
  lang: 'ko-KR',
  title: 'RedDokia',
  description: 'High-Performance Web IDE & 3D Studio Docking Layout Framework',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${rootBase}favicon.svg` }]
  ],
  themeConfig: {
    logo: undefined,
    nav: [
      { text: '문서 홈', link: '/' },
      { text: '가이드 & 아키텍처', link: '/01_WEB_IDE_LAYOUT_CONCEPTS' },
      { text: '시작하기', link: '/03_GETTING_STARTED_AND_API_GUIDE' },
      { text: 'API 레퍼런스', link: '/api/' },
      { text: '라이브 예제', link: `${rootBase}examples/`, target: '_self' },
      { text: '메인 홈', link: rootBase, target: '_self' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/redcamel/RedDokia' }
    ],
    sidebar: [
      {
        text: '핵심 아키텍처 & 개념',
        items: [
          {
            text: '1. 웹 IDE 레이아웃 핵심 개념',
            link: '/01_WEB_IDE_LAYOUT_CONCEPTS'
          },
          {
            text: '2. 코어 엔진 아키텍처 명세',
            link: '/02_CORE_ENGINE_ARCHITECTURE_SPEC'
          },
          {
            text: '3. 시작하기 및 API 가이드',
            link: '/03_GETTING_STARTED_AND_API_GUIDE'
          }
        ]
      },
      {
        text: 'API: 컴포넌트 & 컨트롤러',
        collapsed: false,
        items: [
          { text: '전체 API 목차 (Overview)', link: '/api/' },
          { text: 'RedDokiaWorkbench', link: '/api/variables/RedDokiaWorkbench' },
          { text: 'RedDokiaWorkbenchProps', link: '/api/interfaces/RedDokiaWorkbenchProps' },
          { text: 'RedDokiaController', link: '/api/interfaces/RedDokiaController' },
          { text: 'RedDokiaViewSpec', link: '/api/interfaces/RedDokiaViewSpec' },
          { text: 'RedDokiaViewRenderProps', link: '/api/interfaces/RedDokiaViewRenderProps' },
          { text: 'RedDokiaResizeEvent', link: '/api/interfaces/RedDokiaResizeEvent' },
          { text: 'RedDokiaEmptyCenterRenderProps', link: '/api/interfaces/RedDokiaEmptyCenterRenderProps' },
          { text: 'ViewIcon', link: '/api/functions/ViewIcon' }
        ]
      },
      {
        text: 'API: 레이아웃 트리 & 테마',
        collapsed: false,
        items: [
          { text: 'RedDokiaLayoutState', link: '/api/interfaces/RedDokiaLayoutState' },
          { text: 'RedDokiaLayoutPreset', link: '/api/interfaces/RedDokiaLayoutPreset' },
          { text: 'SplitNode', link: '/api/interfaces/SplitNode' },
          { text: 'GroupNode', link: '/api/interfaces/GroupNode' },
          { text: 'NodeConstraints', link: '/api/interfaces/NodeConstraints' },
          { text: 'RedDokiaTheme', link: '/api/interfaces/RedDokiaTheme' },
          { text: 'RedDokiaCommandItem', link: '/api/interfaces/RedDokiaCommandItem' },
          { text: 'REDDOKIA_THEMES', link: '/api/variables/REDDOKIA_THEMES' }
        ]
      },
      {
        text: 'API: 코어 엔진 (Zero-Allocation)',
        collapsed: false,
        items: [
          { text: 'solveLayoutGeometry', link: '/api/functions/solveLayoutGeometry' },
          { text: 'createSolvedGeometryBuffer', link: '/api/functions/createSolvedGeometryBuffer' },
          { text: 'SolvedGeometry', link: '/api/interfaces/SolvedGeometry' },
          { text: 'hitTestDockTarget', link: '/api/functions/hitTestDockTarget' },
          { text: 'createDockHitTargetBuffer', link: '/api/functions/createDockHitTargetBuffer' },
          { text: 'DockHitTarget', link: '/api/interfaces/DockHitTarget' }
        ]
      },
      {
        text: 'API: 트리 연산 함수 (TreeOps)',
        collapsed: true,
        items: [
          { text: 'compileLayoutSchema', link: '/api/functions/compileLayoutSchema' },
          { text: 'getEffectiveMinSize', link: '/api/functions/getEffectiveMinSize' },
          { text: 'getEffectiveMaxSize', link: '/api/functions/getEffectiveMaxSize' },
          { text: 'normalizeTree', link: '/api/functions/normalizeTree' },
          { text: 'dockViewToTargetInTree', link: '/api/functions/dockViewToTargetInTree' },
          { text: 'dockViewToEdgeSlotInTree', link: '/api/functions/dockViewToEdgeSlotInTree' },
          { text: 'dockViewToRootEdgeInTree', link: '/api/functions/dockViewToRootEdgeInTree' },
          { text: 'openViewInDocumentGroupInTree', link: '/api/functions/openViewInDocumentGroupInTree' },
          { text: 'closeViewByIdInTree', link: '/api/functions/closeViewByIdInTree' },
          { text: 'closeOtherViewsInGroupInTree', link: '/api/functions/closeOtherViewsInGroupInTree' },
          { text: 'closeViewsToRightInGroupInTree', link: '/api/functions/closeViewsToRightInGroupInTree' },
          { text: 'closeSavedViewsInGroupInTree', link: '/api/functions/closeSavedViewsInGroupInTree' },
          { text: 'closeAllViewsInGroupInTree', link: '/api/functions/closeAllViewsInGroupInTree' },
          { text: 'reorderGroupViewInTree', link: '/api/functions/reorderGroupViewInTree' },
          { text: 'toggleEdgeSlotInTree', link: '/api/functions/toggleEdgeSlotInTree' },
          { text: 'equalizeSplitChildrenInTree', link: '/api/functions/equalizeSplitChildrenInTree' },
          { text: 'reconcileRestoredTree', link: '/api/functions/reconcileRestoredTree' }
        ]
      }
    ],
    search: {
      provider: 'local'
    },
    outline: {
      level: [2, 3],
      label: '목차'
    },
    docFooter: {
      prev: '이전 문서',
      next: '다음 문서'
    }
  }
});
