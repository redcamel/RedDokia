import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts multi-tab groups inside `contents` (`children` array, `activeViewId`, `icon`, `closable`).
 * [KO] `contents` 내부 멀티 탭 그룹(`children` 배열, `activeViewId`, `icon`, `closable`) 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
