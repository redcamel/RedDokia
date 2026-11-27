var e=`import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export const dock = new RedDokia(document.getElementById('app')!, {
  views: viewsSchema,
  layout: layoutSchema,
  customTheme: {
    accent: '#6366f1',
    islandRadius: '10px',
  },
});
`;export{e as default};