import { RedDokiaIcons, RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import GroupActions from './GroupActions';
import { viewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Tab Context Menu (`getTabContextMenuItems`) and Live Tab Metadata (`updateView`) workspace into `container`.
 * [KO] 탭 우클릭 컨텍스트 메뉴 확장(`getTabContextMenuItems`)과 실시간 탭 상태 제어(`updateView`) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  renderGroupActions: GroupActions,
  getTabContextMenuItems: ({ viewId, viewSpec, controller }) => [
    {
      id: 'toggle-verified-tag',
      label: 'Toggle [VERIFIED] Tag',
      icon: RedDokiaIcons.CheckCircle2,
      dividerBefore: true,
      action: () => {
        const current = viewSpec?.title || viewId;
        const nextTitle = current.startsWith('[VERIFIED] ')
          ? current.replace('[VERIFIED] ', '')
          : `[VERIFIED] ${current}`;
        controller.updateView(viewId, { title: nextTitle });
      },
    },
  ],
});
