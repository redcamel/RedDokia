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
        { text: isKo ? '3분 빠른 시작' : '3-Minute Quick Start', link: `${p}/guide/quick-start` }
      ]
    },
    {
      text: isKo ? '핵심 가이드' : 'Core Guide',
      collapsed: false,
      items: [
        {
          text: isKo ? '실전 레이아웃 레시피' : 'Layout Recipes',
          link: `${p}/guide/layout-recipes`
        },
        {
          text: isKo ? '패널 작성 & 상태 공유' : 'Panels & State Sharing',
          link: `${p}/guide/panels-and-state`
        },
        {
          text: isKo ? '엣지 드로어 · 플로팅 · 팝아웃' : 'Docking, Drawers & Pop-out',
          link: `${p}/guide/docking-and-windows`
        },
        {
          text: isKo ? '쉘 · 탭 · 메뉴 커스터마이징' : 'Custom Slots, Tabs & Menus',
          link: `${p}/guide/custom-slots-and-menus`
        },
        {
          text: isKo ? '컨트롤러 · 자동 저장 · 테마' : 'Controller, Persistence & Theming',
          link: `${p}/guide/controller-and-theming`
        },
        {
          text: isKo ? 'API 레퍼런스 목차' : 'API Overview',
          link: `${p}/api/`
        }
      ]
    },
    {
      text: isKo ? 'API: 엔진 & 컴포넌트' : 'API: Engine & Components',
      collapsed: true,
      items: [
        { text: 'createRedDokia', link: `${p}/api/functions/createRedDokia` },
        { text: 'createRedDokiaGrid', link: `${p}/api/functions/createRedDokiaGrid` },
        { text: 'RedDokiaEngine', link: `${p}/api/classes/RedDokiaEngine` },
        { text: 'RedDokia', link: `${p}/api/variables/RedDokia` },
        { text: 'RedDokiaGrid', link: `${p}/api/variables/RedDokiaGrid` },
        { text: 'RedDokiaOptions', link: `${p}/api/interfaces/RedDokiaOptions` },
        { text: 'RedDokiaProps', link: `${p}/api/interfaces/RedDokiaProps` },
        { text: 'RedDokiaController', link: `${p}/api/interfaces/RedDokiaController` },
        { text: 'RedDokiaViewSchema', link: `${p}/api/interfaces/RedDokiaViewSchema` },
        { text: 'RedDokiaViewSpec', link: `${p}/api/interfaces/RedDokiaViewSpec` },
        { text: 'RedDokiaPanelContext', link: `${p}/api/interfaces/RedDokiaPanelContext` },
        { text: 'RedDokiaViewRenderProps', link: `${p}/api/interfaces/RedDokiaViewRenderProps` },
        { text: 'RedDokiaResizeEvent', link: `${p}/api/interfaces/RedDokiaResizeEvent` },
        { text: 'ViewIcon', link: `${p}/api/functions/ViewIcon` }
      ]
    },
    {
      text: isKo ? 'API: 레이아웃 스키마 & 테마' : 'API: Layout Schema & Themes',
      collapsed: true,
      items: [
        { text: 'RedDokiaLayoutSchema', link: `${p}/api/type-aliases/RedDokiaLayoutSchema` },
        { text: 'RedDokiaZoneLayoutShorthand', link: `${p}/api/interfaces/RedDokiaZoneLayoutShorthand` },
        { text: 'RedDokiaSplitSchema', link: `${p}/api/interfaces/RedDokiaSplitSchema` },
        { text: 'RedDokiaGroupSchema', link: `${p}/api/interfaces/RedDokiaGroupSchema` },
        { text: 'RedDokiaLayoutState', link: `${p}/api/interfaces/RedDokiaLayoutState` },
        { text: 'RedDokiaLayoutPreset', link: `${p}/api/interfaces/RedDokiaLayoutPreset` },
        { text: 'SplitNode', link: `${p}/api/interfaces/SplitNode` },
        { text: 'GroupNode', link: `${p}/api/interfaces/GroupNode` },
        { text: 'NodeConstraints', link: `${p}/api/interfaces/NodeConstraints` },
        { text: 'RedDokiaTheme', link: `${p}/api/interfaces/RedDokiaTheme` },
        { text: 'REDDOKIA_THEMES', link: `${p}/api/variables/REDDOKIA_THEMES` },
        { text: 'RedDokiaLocaleStrings', link: `${p}/api/interfaces/RedDokiaLocaleStrings` }
      ]
    }
  ];
}

export default defineConfig({
  base: `${rootBase}docs/`,
  outDir: customOutDir,
  title: 'RedDokia',
  ignoreDeadLinks: [
    /\/examples(\/|$)/
  ],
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
