import { RedDokia } from 'reddokia';
import { step15LayoutSchema } from '../layoutSchema';
import { step15ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 15 Persistence & History Studio with `storageKey` auto-save.
 * [KO] `storageKey` 자동 영속화, JSON 직렬화, Undo/Redo를 통합 시연하는 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: step15ViewsSchema,
  layout: step15LayoutSchema,
  storageKey: 'reddokia-tutorial-step15',
  storageVersion: 'v1',
});
