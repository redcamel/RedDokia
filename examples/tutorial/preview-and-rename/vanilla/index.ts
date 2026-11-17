import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Italic Preview Tab (`preview: true`) & Runtime Tab Title Update (`updateView`) workspace into `container`.
 * [KO] 이탤릭 프리뷰 탭(`preview: true`) 승격 및 `updateView()`를 통한 탭 제목 변경 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
