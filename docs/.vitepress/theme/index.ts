import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-after': () =>
        h(
          'footer',
          {
            style:
              'margin-top: 32px; padding-top: 16px; border-top: 1px solid var(--vp-c-divider); font-size: 13px; color: var(--vp-c-text-2); text-align: center;',
          },
          [
            '© 2026-present ',
            h(
              'a',
              {
                href: 'https://github.com/redcamel',
                target: '_blank',
                rel: 'noopener noreferrer',
                style:
                  'color: var(--vp-c-text-1); font-weight: 500; text-decoration: underline; text-underline-offset: 3px;',
              },
              'RedCamel'
            ),
          ]
        ),
    });
  },
};
