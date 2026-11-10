import type { RedDokiaViewSchema } from 'reddokia/react';
import { ThmInspectorPanel, ThmSwitcherPanel } from './panels';

export const step29ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'thm-switcher',
    title: 'Theme & Locale Deck',
    closable: false,
    component: ThmSwitcherPanel
  },
  {
    id: 'thm-inspector',
    title: 'Live Token Inspector',
    badge: 'i18n',
    component: ThmInspectorPanel
  }
];
