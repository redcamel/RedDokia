import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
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
    pinned: true,
    closable: false,
    component: TabStateControlPanel,
  },
  {
    id: 'dirty-tab',
    title: 'Tab State (Dirty)',
    icon: RedDokiaIcons.Flame,
    dirty: true,
    badge: 3,
    component: TabStateControlPanel,
  },
  {
    id: 'saved-tab-a',
    title: 'Tab State A (Saved)',
    icon: RedDokiaIcons.FileCode,
    component: TabStateControlPanel,
  },
  {
    id: 'saved-tab-b',
    title: 'Tab State B (Saved)',
    icon: RedDokiaIcons.FileText,
    component: TabStateControlPanel,
  },
];
