import { type RedDokiaViewSchema } from 'reddokia';
import fileCodeIcon from '../../../common/icons/file-code.svg?raw';
import fileTextIcon from '../../../common/icons/file-text.svg?raw';
import CloseGuardPanel from './CloseGuardPanel.svelte';

/**
 * [EN] View registry mapping the unsaved draft tab and saved notes tab to CloseGuardPanel.svelte.
 * [KO] 미저장 탭과 저장된 탭 뷰 ID를 `CloseGuardPanel.svelte`와 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'unsaved-doc',
    title: 'Close Guard (Unsaved)',
    icon: fileCodeIcon,
    // [EN] Intercepted by `onBeforeCloseView` before closing
    // [KO] 닫기 시도 시 `onBeforeCloseView` 가드에 의해 가로채집니다
    dirty: true,
    component: CloseGuardPanel,
  },
  {
    id: 'clean-doc',
    title: 'Close Guard (Saved)',
    icon: fileTextIcon,
    dirty: false,
    component: CloseGuardPanel,
  },
];
