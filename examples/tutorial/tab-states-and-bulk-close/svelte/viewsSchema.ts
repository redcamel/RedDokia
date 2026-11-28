import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import fileCodeIcon from '../../../common/icons/file-code.svg?raw';
import fileTextIcon from '../../../common/icons/file-text.svg?raw';
import flameIcon from '../../../common/icons/flame.svg?raw';
import TabStateControlPanel from './TabStateControlPanel.svelte';

/**
 * [EN] View registry mapping pinned, dirty/badged, and saved tabs to TabStateControlPanel.svelte.
 * [KO] 고정 탭(`pinned`), 미저장/배지 탭(`dirty`, `badge`), 일반 저장 탭을 `TabStateControlPanel.svelte`와 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'pinned-tab',
    title: 'Tab State (Pinned)',
    icon: RedDokiaIcons.Pin,
    // [EN] Pinned tab stays anchored on the left and is protected from bulk close
    // [KO] 고정 탭(`pinned`)은 좌측에 고정되며 일괄 닫기 대상에서 보호됩니다
    pinned: true,
    closable: false,
    component: TabStateControlPanel,
  },
  {
    id: 'dirty-tab',
    title: 'Tab State (Dirty)',
    icon: flameIcon,
    // [EN] Dirty indicator (●) marks unsaved changes and is skipped by `closeSavedViews()`
    // [KO] 미저장 점(●)을 표시하며 `closeSavedViews()` 호출 시 닫히지 않고 보호됩니다
    dirty: true,
    // [EN] Live counter/status badge displayed directly on the tab header
    // [KO] 탭 헤더에 실시간 카운터·상태 배지를 표시합니다
    badge: 3,
    component: TabStateControlPanel,
  },
  {
    id: 'saved-tab-a',
    title: 'Tab State A (Saved)',
    icon: fileCodeIcon,
    component: TabStateControlPanel,
  },
  {
    id: 'saved-tab-b',
    title: 'Tab State B (Saved)',
    icon: fileTextIcon,
    component: TabStateControlPanel,
  },
];
