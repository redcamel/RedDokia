import { RedDokiaIcons, RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import GroupActions from './GroupActions';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Tab Context Menu (`getTabContextMenuItems`) and Live Tab Metadata (`updateView`) workspace in React.
 * [KO] React 환경에서 탭 우클릭 컨텍스트 메뉴 확장(`getTabContextMenuItems`)과 실시간 탭 상태 제어(`updateView`) 워크스페이스를 렌더링합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      renderGroupActions={GroupActions}
      // [EN] Append custom actions to the tab right-click context menu
      // [KO] 탭 우클릭 컨텍스트 메뉴에 커스텀 항목(`Toggle [VERIFIED] Tag`) 추가
      getTabContextMenuItems={({ viewId, viewSpec, controller }) => [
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
      ]}
    />
  );
}
