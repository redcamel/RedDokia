import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import GlobalActions from './GlobalActions';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  groupActions: GlobalActions,
});
