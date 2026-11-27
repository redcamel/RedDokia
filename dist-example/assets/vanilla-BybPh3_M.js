var e=`import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import GroupActions from './GroupActions';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  renderGroupActions: GroupActions,
});
`;export{e as default};