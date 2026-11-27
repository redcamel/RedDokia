var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import DocumentPanel from './DocumentPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'main-doc',
    title: 'Document A',
    icon: RedDokiaIcons.FileCode,
    component: DocumentPanel,
  },
  {
    id: 'readme-doc',
    title: 'README.md',
    icon: RedDokiaIcons.FileText,
    component: DocumentPanel,
  },
];
`;export{e as default};