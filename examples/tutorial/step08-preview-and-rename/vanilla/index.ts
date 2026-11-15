import { RedDokia } from 'reddokia';
import { step08LayoutSchema } from '../layoutSchema';
import { step08ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Italic Preview Tab (`preview: true`) & Inline Tab Rename (`renamable: true`, `F2`) workspace into `container`.
 * [KO] 이탤릭 프리뷰 탭(`preview: true`) 승격 및 인라인 탭 이름 변경(`renamable: true`, `F2`) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = new RedDokia(container, {
  views: step08ViewsSchema,
  layout: step08LayoutSchema,
  onRenameView: (viewId, newTitle) => {
    console.log(`[onRenameView] ${viewId} -> ${newTitle}`);
  },
});
