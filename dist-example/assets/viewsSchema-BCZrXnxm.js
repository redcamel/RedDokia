var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ThemeStudioPanel from './ThemeStudioPanel.svelte';
import TokenPreviewPanel from './TokenPreviewPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'theme-studio',
    title: 'Theme Studio',
    icon: RedDokiaIcons.Palette,
    closable: false,
    component: ThemeStudioPanel,
  },
  {
    id: 'token-preview',
    title: 'Design Tokens',
    icon: RedDokiaIcons.Sparkles,
    component: TokenPreviewPanel,
  },
];
`;export{e as default};