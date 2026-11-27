var e=`import type { RedDokiaLayoutSchema } from 'reddokia';
import EmptyContents from './EmptyContents.vue';

export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: ['main-doc', 'readme-doc'],
    renderEmptyContents: EmptyContents,
  },
};
`;export{e as default};