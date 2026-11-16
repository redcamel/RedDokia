import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Multi-Tab Groups & Standard 4-Zone IDE Layout in Vanilla TypeScript.
 * [KO] 순수 TypeScript로 멀티 탭 그룹과 표준 4영역(`left`, `center`, `right`, `bottom`) 워크스페이스를 마운트합니다.
 */
export function mountApp(container: HTMLElement): RedDokia {
  return new RedDokia(container, {
    views: viewsSchema,
    layout: layoutSchema,
  });
}
