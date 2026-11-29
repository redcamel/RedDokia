import { defineComponent, h } from 'vue';
import { useData, withBase } from 'vitepress';
import pkg from '../../../package.json';

const X_SVG_PATH =
  'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z';
const GITHUB_SVG_PATH =
  'M12 .5C5.649.5.5 5.649.5 12c0 5.084 3.297 9.395 7.868 10.916.575.107.786-.25.786-.554 0-.274-.01-1.182-.016-2.144-3.2.695-3.876-1.36-3.876-1.36-.523-1.329-1.278-1.682-1.278-1.682-1.044-.714.079-.7.079-.7 1.155.082 1.763 1.186 1.763 1.186 1.026 1.759 2.692 1.251 3.349.956.104-.743.401-1.251.73-1.538-2.555-.291-5.242-1.278-5.242-5.686 0-1.256.449-2.283 1.185-3.088-.119-.29-.513-1.461.112-3.046 0 0 .966-.309 3.166 1.18a10.99 10.99 0 0 1 2.884-.388c.978.005 1.964.132 2.884.388 2.198-1.489 3.163-1.18 3.163-1.18.627 1.585.233 2.756.114 3.046.738.805 1.184 1.832 1.184 3.088 0 4.419-2.691 5.392-5.254 5.677.413.356.781 1.057.781 2.131 0 1.539-.014 2.778-.014 3.157 0 .307.207.666.792.553C20.207 21.391 23.5 17.081 23.5 12 23.5 5.649 18.351.5 12 .5z';

function renderBrandSvg(path: string, size: number) {
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'currentColor',
      'aria-hidden': 'true',
    },
    [h('path', { d: path })]
  );
}

export const DocsFooter = defineComponent({
  name: 'RedDokiaDocsFooter',
  setup() {
    const { lang } = useData();

    return () => {
      const isKo = (lang.value || '').toLowerCase().startsWith('ko');
      const localePrefix = isKo ? '/ko' : '/en';
      const homeHref = withBase('/../');
      const tutorialsHref = withBase('/../examples/');
      const quickStartHref = withBase(`${localePrefix}/guide/quick-start.html`);
      const apiHref = withBase(`${localePrefix}/api/index.html`);

      return h('footer', { class: 'rd-docs-footer' }, [
        h('div', { class: 'rd-docs-footer__top' }, [
          h('div', { class: 'rd-docs-footer__brand' }, [
            h('strong', { class: 'rd-docs-footer__name' }, 'RedDokia'),
            h('span', { class: 'rd-docs-footer__badge' }, `v${pkg.version}`),
          ]),
          h(
            'nav',
            {
              class: 'rd-docs-footer__links',
              'aria-label': isKo ? '문서 하단 바로가기' : 'Documentation footer links',
            },
            [
              h('a', { href: homeHref, target: '_self' }, isKo ? '홈' : 'Home'),
              h(
                'a',
                { href: quickStartHref },
                isKo ? '빠른 시작' : 'Quick Start'
              ),
              h(
                'a',
                { href: tutorialsHref, target: '_self' },
                isKo ? '라이브 튜토리얼' : 'Live Tutorials'
              ),
              h('a', { href: apiHref }, isKo ? 'API 레퍼런스' : 'API Reference'),
              h(
                'a',
                {
                  href: 'https://www.npmjs.com/package/reddokia',
                  target: '_blank',
                  rel: 'noopener noreferrer',
                },
                'npm'
              ),
              h(
                'a',
                {
                  href: 'https://github.com/redcamel/RedDokia',
                  target: '_blank',
                  rel: 'noopener noreferrer',
                },
                'GitHub'
              ),
              h(
                'a',
                {
                  href: 'https://github.com/redcamel/RedDokia/issues',
                  target: '_blank',
                  rel: 'noopener noreferrer',
                },
                isKo ? '이슈 & 피드백' : 'Issues'
              ),
            ]
          ),
        ]),
        h('div', { class: 'rd-docs-footer__bottom' }, [
          h('span', null, [
            '© 2026-present ',
            h(
              'a',
              {
                href: 'https://github.com/redcamel',
                target: '_blank',
                rel: 'noopener noreferrer',
                class: 'rd-docs-footer__author',
              },
              'RedCamel'
            ),
          ]),
          h('div', { class: 'rd-docs-footer__socials' }, [
            h(
              'a',
              {
                href: 'https://x.com/redcamel15',
                target: '_blank',
                rel: 'noopener noreferrer',
                class: 'rd-docs-footer__social-btn',
                'aria-label': 'X (Twitter) @redcamel15',
                title: 'X (Twitter) @redcamel15',
              },
              [renderBrandSvg(X_SVG_PATH, 15)]
            ),
            h(
              'a',
              {
                href: 'https://github.com/redcamel/RedDokia',
                target: '_blank',
                rel: 'noopener noreferrer',
                class: 'rd-docs-footer__social-btn',
                'aria-label': 'GitHub Repository',
                title: 'GitHub Repository',
              },
              [renderBrandSvg(GITHUB_SVG_PATH, 17)]
            ),
          ]),
        ]),
      ]);
    };
  },
});

export default DocsFooter;
