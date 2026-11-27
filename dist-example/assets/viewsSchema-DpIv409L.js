var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ThemeStudioPanel from './ThemeStudioPanel';
import TokenPreviewPanel from './TokenPreviewPanel';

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