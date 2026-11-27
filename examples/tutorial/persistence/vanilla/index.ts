import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Persistence Studio with `storageKey` auto-save and JSON snapshots.
 * [KO] `storageKey` 자동 영속화와 JSON 스냅샷 직렬화를 시연하는 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  // [EN] Automatically persists and restores layout snapshots in `localStorage`
  // [KO] `localStorage`에 레이아웃 스냅샷을 자동 저장하고 새로고침 시 복원합니다
  storageKey: 'reddokia-tutorial-persistence-v1',
});
