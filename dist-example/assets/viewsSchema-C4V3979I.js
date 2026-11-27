var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ThemeStudioPanel from './ThemeStudioPanel.vue';
import TokenPreviewPanel from './TokenPreviewPanel.vue';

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