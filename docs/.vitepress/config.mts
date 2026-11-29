// VitePress symmetric dual-locale configuration (/en/ and /ko/) with dynamic GitHub Pages base support.
import path from 'node:path';
import { defineConfig, type DefaultTheme } from 'vitepress';

const rootBase = (process.env.REDDOKIA_BASE || '/').replace(/\/?$/, '/');
const customOutDir = process.env.REDDOKIA_DOCS_OUTDIR
  ? path.resolve(import.meta.dirname, '../..', process.env.REDDOKIA_DOCS_OUTDIR)
  : undefined;

function buildSidebar(
  prefix: '/en' | '/ko',
  isKo: boolean
): DefaultTheme.SidebarItem[] {
  const p = prefix;
  return [
    {
      text: isKo ? '시작하기' : 'Getting Started',
      collapsed: false,
      items: [
        { text: isKo ? '개요' : 'Overview', link: `${p}/` },
        {
          text: isKo ? '3분 빠른 시작' : '3-Minute Quick Start',
          link: `${p}/guide/quick-start`,
        },
        {
          text: isKo ? '프레임워크별 실전 가이드' : 'Framework Guides',
          link: `${p}/guide/frameworks`,
        },
      ],
    },
    {
      text: isKo ? '핵심 가이드' : 'Core Guide',
      collapsed: false,
      items: [
        {
          text: isKo ? '레이아웃 & 크기 제약' : 'Layout & Constraints',
          link: `${p}/guide/layout-and-constraints`,
        },
        {
          text: isKo ? '패널 · Keep-Alive · 리사이즈' : 'Panels, Keep-Alive & Resize',
          link: `${p}/guide/panels-and-keepalive`,
        },
        {
          text: isKo ? '워크벤치 쉘 & 컨텍스트 메뉴' : 'Workbench Shell & Menus',
          link: `${p}/guide/shell-and-customization`,
        },
        {
          text: isKo ? '테마 · 디자인 토큰 & 다국어' : 'Theming, Tokens & i18n',
          link: `${p}/guide/theming-and-i18n`,
        },
        {
          text: isKo
            ? '탭 제어 · 닫기 가드 · 외부 DnD'
            : 'Tabs, Close Guard & External DnD',
          link: `${p}/guide/interactions-and-dnd`,
        },
        {
          text: isKo
            ? '플로팅 · OS 팝아웃 · 영속성'
            : 'Floating, Pop-out & Persistence',
          link: `${p}/guide/windows-and-persistence`,
        },
        {
          text: isKo ? 'Strict CSP & 프로덕션 가이드' : 'Strict CSP & Production',
          link: `${p}/guide/security-and-csp`,
        },
        {
          text: isKo ? '트러블슈팅 & FAQ' : 'Troubleshooting & FAQ',
          link: `${p}/guide/troubleshooting`,
        },
      ],
    },
    {
      text: isKo ? 'API: 코어 & 컨트롤러' : 'API: Core & Controller',
      collapsed: true,
      items: [
        { text: isKo ? 'API 전체 목차' : 'API Index', link: `${p}/api/` },
        { text: 'RedDokia', link: `${p}/api/classes/RedDokia` },
        { text: 'RedDokiaProps', link: `${p}/api/interfaces/RedDokiaProps` },
        {
          text: 'RedDokiaController',
          link: `${p}/api/interfaces/RedDokiaController`,
        },
        {
          text: 'RedDokiaInstance',
          link: `${p}/api/interfaces/RedDokiaInstance`,
        },
        {
          text: 'RedDokiaViewSchema',
          link: `${p}/api/interfaces/RedDokiaViewSchema`,
        },
        {
          text: 'RedDokiaViewRenderProps',
          link: `${p}/api/interfaces/RedDokiaViewRenderProps`,
        },
        {
          text: 'RedDokiaResizeEvent',
          link: `${p}/api/interfaces/RedDokiaResizeEvent`,
        },
        {
          text: 'RedDokiaExternalDragOptions',
          link: `${p}/api/interfaces/RedDokiaExternalDragOptions`,
        },
        {
          text: 'RedDokiaExternalNativeDropEvent',
          link: `${p}/api/interfaces/RedDokiaExternalNativeDropEvent`,
        },
        {
          text: 'RedDokiaGroupActionsRenderProps',
          link: `${p}/api/interfaces/RedDokiaGroupActionsRenderProps`,
        },
        { text: 'RedDokiaIcons', link: `${p}/api/variables/RedDokiaIcons` },
      ],
    },
    {
      text: isKo ? 'API: 레이아웃 · 쉘 · 테마 · i18n' : 'API: Layout, Shell, Themes & i18n',
      collapsed: true,
      items: [
        {
          text: 'RedDokiaLayoutSchema',
          link: `${p}/api/type-aliases/RedDokiaLayoutSchema`,
        },
        {
          text: 'RedDokiaZoneLayoutSchema',
          link: `${p}/api/interfaces/RedDokiaZoneLayoutSchema`,
        },
        {
          text: 'RedDokiaSplitSchema',
          link: `${p}/api/interfaces/RedDokiaSplitSchema`,
        },
        {
          text: 'RedDokiaGroupSchema',
          link: `${p}/api/interfaces/RedDokiaGroupSchema`,
        },
        {
          text: 'RedDokiaLayoutState',
          link: `${p}/api/interfaces/RedDokiaLayoutState`,
        },
        { text: 'RedDokiaSplitNode', link: `${p}/api/interfaces/RedDokiaSplitNode` },
        { text: 'RedDokiaGroupNode', link: `${p}/api/interfaces/RedDokiaGroupNode` },
        {
          text: 'RedDokiaNodeConstraints',
          link: `${p}/api/interfaces/RedDokiaNodeConstraints`,
        },
        {
          text: 'RedDokiaTabContextMenuConfig',
          link: `${p}/api/interfaces/RedDokiaTabContextMenuConfig`,
        },
        { text: 'RedDokiaTheme', link: `${p}/api/interfaces/RedDokiaTheme` },
        {
          text: 'RedDokiaCustomThemeDefinition',
          link: `${p}/api/interfaces/RedDokiaCustomThemeDefinition`,
        },
        {
          text: 'RedDokiaLocaleOverrides',
          link: `${p}/api/type-aliases/RedDokiaLocaleOverrides`,
        },
        {
          text: 'RedDokiaLocaleStrings',
          link: `${p}/api/interfaces/RedDokiaLocaleStrings`,
        },
      ],
    },
  ];
}

export default defineConfig({
  base: `${rootBase}docs/`,
  outDir: customOutDir,
  title: 'RedDokia',
  ignoreDeadLinks: [/\/examples(\/|\?|$)/],
  head: [
    [
      'link',
      { rel: 'icon', type: 'image/svg+xml', href: `${rootBase}favicon.svg` },
    ],
    ['meta', { property: 'og:site_name', content: 'RedDokia' }],
    ['meta', { property: 'og:type', content: 'website' }],
    [
      'meta',
      {
        property: 'og:image',
        content: 'https://redcamel.github.io/RedDokia/og-image.png',
      },
    ],
    ['meta', { property: 'og:image:width', content: '1280' }],
    ['meta', { property: 'og:image:height', content: '640' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:site', content: '@redcamel15' }],
    ['meta', { name: 'twitter:creator', content: '@redcamel15' }],
    [
      'meta',
      {
        name: 'twitter:image',
        content: 'https://redcamel.github.io/RedDokia/og-image.png',
      },
    ],
  ],
  transformPageData(pageData) {
    const rel = pageData.relativePath.replace(/\\/g, '/');
    const isKo = rel.startsWith('ko/');
    if (rel === 'en/api/index.md' || rel === 'ko/api/index.md') {
      pageData.title = isKo
        ? 'TypeScript API 레퍼런스'
        : 'TypeScript API Reference';
    }
    if (pageData.frontmatter?.description) return;
    const title = pageData.title || 'RedDokia';
    if (rel.includes('/api/')) {
      pageData.description = isKo
        ? `${title} — RedDokia 공식 TypeScript API 레퍼런스 (React, Vue 3, Svelte 5, Vanilla TS 도킹 워크벤치 엔진).`
        : `${title} — RedDokia official TypeScript API reference for the zero-dependency docking workbench engine (React, Vue 3, Svelte 5 & Vanilla TS).`;
    } else if (rel.includes('/guide/')) {
      pageData.description = isKo
        ? `RedDokia 가이드: ${title} — Zero-Unmount 도킹 레이아웃, 6-슬롯 EdgeBar, 플로팅 및 OS 팝아웃 구성 방법.`
        : `RedDokia Guide: ${title} — Zero-Unmount docking layout, 6-slot EdgeBar, floating windows, and OS pop-out configuration.`;
    }
  },
  transformHead({ pageData }) {
    const rel = pageData.relativePath.replace(/\\/g, '/');
    if (rel === 'index.md') return [];
    const cleanHtmlPath = rel
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '.html');
    const docsOrigin = 'https://redcamel.github.io/RedDokia/docs/';
    const canonicalUrl = `${docsOrigin}${cleanHtmlPath}`;
    const pageTitle = pageData.title
      ? `${pageData.title} | RedDokia`
      : 'RedDokia Documentation';
    const pageDesc =
      pageData.description ||
      'Zero-dependency docking workbench engine for Vanilla, React, Vue 3 & Svelte 5.';

    const dynamicHead: Array<[string, Record<string, string>]> = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDesc }],
    ];

    if (cleanHtmlPath.startsWith('en/') || cleanHtmlPath.startsWith('ko/')) {
      const subPath = cleanHtmlPath.replace(/^(en|ko)\//, '');
      const enUrl = `${docsOrigin}en/${subPath}`;
      const koUrl = `${docsOrigin}ko/${subPath}`;
      dynamicHead.push(
        ['link', { rel: 'alternate', hreflang: 'en', href: enUrl }],
        ['link', { rel: 'alternate', hreflang: 'ko', href: koUrl }],
        ['link', { rel: 'alternate', hreflang: 'x-default', href: enUrl }]
      );
    }

    return dynamicHead;
  },
  themeConfig: {
    siteTitle: false,
    logo: {
      dark: '/logo-dark.svg',
      light: '/logo-light.svg',
      alt: 'RedDokia',
    },
    search: {
      provider: 'local',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/redcamel/RedDokia' },
    ],
    footer: {
      copyright:
        '© 2026-present <a href="https://github.com/redcamel" target="_blank" rel="noopener noreferrer">RedCamel</a>',
    },
  },
  locales: {
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      description:
        'Zero-dependency docking workbench engine for Vanilla, React, Vue 3 & Svelte 5.',
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/en/', activeMatch: '^/en/(index|guide/)' },
          { text: 'Quick Start', link: '/en/guide/quick-start' },
          { text: 'API Reference', link: '/en/api/', activeMatch: '^/en/api/' },
          { text: 'Tutorials', link: '/../examples/', target: '_self' },
          { text: 'Home', link: '/../', target: '_self' },
        ],
        sidebar: buildSidebar('/en', false),
        outline: {
          level: [2, 3],
          label: 'On this page',
        },
        docFooter: {
          prev: 'Previous page',
          next: 'Next page',
        },
      },
    },
    ko: {
      label: '한국어',
      lang: 'ko-KR',
      link: '/ko/',
      description:
        'React 18/19 · Vue 3 · Svelte 5 · Vanilla TS용 Zero-Dependency 도킹 워크벤치 엔진',
      themeConfig: {
        nav: [
          { text: '가이드', link: '/ko/', activeMatch: '^/ko/(index|guide/)' },
          { text: '빠른 시작', link: '/ko/guide/quick-start' },
          {
            text: 'API 레퍼런스',
            link: '/ko/api/',
            activeMatch: '^/ko/api/',
          },
          {
            text: '튜토리얼',
            link: '/../examples/',
            target: '_self',
          },
          { text: '홈', link: '/../', target: '_self' },
        ],
        sidebar: buildSidebar('/ko', true),
        outline: {
          level: [2, 3],
          label: '목차',
        },
        docFooter: {
          prev: '이전 문서',
          next: '다음 문서',
        },
      },
    },
  },
});
