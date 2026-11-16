import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 15 Persistence & History Studio with `storageKey` auto-save.
 * [KO] `storageKey` 자동 영속화, JSON 직렬화, Undo/Redo를 통합 시연하는 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  storageKey: 'reddokia-tutorial-persistence',
  storageVersion: 'v1',
});
