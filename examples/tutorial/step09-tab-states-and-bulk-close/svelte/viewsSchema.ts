import type { RedDokiaViewSchema } from 'reddokia';
import TabStateControlPanel from './TabStateControlPanel.svelte';

/**
 * [EN] View registry mapping pinned, dirty/badged, and saved tabs to TabStateControlPanel.svelte.
 * [KO] 고정 탭(`pinned`), 미저장/배지 탭(`dirty`, `badge`), 일반 저장 탭을 `TabStateControlPanel.svelte`와 매핑하는 뷰 레지스트리입니다.
 */
export const step09ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dashboard',
    title: 'Tab State (Pinned)',
    icon: 'Pin',
    pinned: true,
    closable: false,
    component: TabStateControlPanel,
  },
  {
    id: 'shader-dirty',
    title: 'Tab State (Dirty)',
    icon: 'Flame',
    dirty: true,
    badge: 3,
    component: TabStateControlPanel,
  },
  {
    id: 'scene-saved',
    title: 'Tab State A (Saved)',
    icon: 'FileCode',
    component: TabStateControlPanel,
  },
  {
    id: 'utils-saved',
    title: 'Tab State B (Saved)',
    icon: 'FileText',
    component: TabStateControlPanel,
  },
];
