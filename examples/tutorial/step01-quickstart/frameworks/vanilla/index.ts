import { createRedDokia } from 'reddokia/vanilla';
import { step01LayoutSchema } from '../../layoutSchema';
import { step01ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

export const instance = createRedDokia(container, {
  views: step01ViewsSchema,
  defaultLayout: step01LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
});
