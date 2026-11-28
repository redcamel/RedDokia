import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Enables optional `localStorage` auto-save via `storageKey` (omit to keep layouts memory-only).
 * [EN] Manual snapshots via `controller.exportLayoutJson()` / `importLayoutJson()` work with or without `storageKey`.
 * [KO] `storageKey`로 `localStorage` 자동 저장·복원을 활성화합니다 (생략 시 브라우저 저장소를 쓰지 않고 메모리 전용으로 동작).
 * [KO] `controller.exportLayoutJson()` / `importLayoutJson()` 수동 JSON 스냅샷은 `storageKey` 유무와 관계없이 사용할 수 있습니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  // [EN] Opt-in localStorage key for auto-saving & restoring workspace layout across reloads
  // [KO] 새로고침 시 워크스페이스 배치를 자동 저장·복원하는 선택형 localStorage 키
  storageKey: 'reddokia-tutorial-persistence-v1',
});
