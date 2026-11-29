import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import './custom.css';
import { DocsFooter } from './DocsFooter';

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-after': () => h(DocsFooter),
    });
  },
};
