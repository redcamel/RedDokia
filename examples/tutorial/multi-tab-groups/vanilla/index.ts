import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a standard 4-zone IDE workspace (`left`, `center`, `right`, `bottom`) with multi-tab groups.
 * [KO] 멀티 탭 그룹과 표준 4영역(`left`, `center`, `right`, `bottom`) 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
