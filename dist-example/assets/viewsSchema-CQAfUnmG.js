var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ContextTestPanel from './ContextTestPanel.svelte';
import LocaleStudioPanel from './LocaleStudioPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'locale-studio',
    title: 'Locale & i18n',
    icon: RedDokiaIcons.Sliders,
    closable: false,
    component: LocaleStudioPanel,
  },
  {
    id: 'context-test',
    title: 'Right-Click Me',
    icon: RedDokiaIcons.FileText,
    component: ContextTestPanel,
  },
];
`;export{e as default};