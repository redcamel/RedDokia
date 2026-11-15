import { RedDokia } from 'reddokia';
import { step02LayoutSchema } from '../layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a 3-pane horizontal & vertical split workspace.
 * [KO] `{ left, right, rightBottom }` 3분할 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: step02ViewsSchema,
  layout: step02LayoutSchema,
});
