/**
 * [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel).
 * [KO] 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/svelte';
import slidersIcon from '../../../common/icons/sliders.svg?raw';
import GroupActionsTabPanel from './GroupActionsTabPanel.svelte';
import PerViewActions from './PerViewActions.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'global-actions-tab',
    title: 'Global Actions',
    icon: RedDokiaIcons.Layout,
    component: GroupActionsTabPanel,
  },
  {
    id: 'per-view-actions-tab',
    title: 'Per-View Actions',
    icon: slidersIcon,
    // [EN] Per-view override: replaces global `groupActions` whenever this tab is active
    // [KO] 개별 뷰 오버라이드: 이 탭이 활성화되면 전역 `groupActions` 대신 전용 버튼을 렌더링합니다
    groupActions: PerViewActions,
    component: GroupActionsTabPanel,
  },
];
