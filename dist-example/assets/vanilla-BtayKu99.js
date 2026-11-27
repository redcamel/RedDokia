var e=`import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export const dock = new RedDokia(document.getElementById('app')!, {
  views: viewsSchema,
  layout: layoutSchema,
  locale: 'ko',
  localeStrings: {
    closeTabTooltip: '탭 닫기 (Custom)',
  },
});
`;export{e as default};