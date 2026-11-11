import { RedDokia } from 'reddokia/react';
import { step24LayoutSchema } from '../../layoutSchema';
import { step24ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 24 Multi-Monitor Popout Portal workspace in React.
 * [KO] React 환경에서 Step 24 다중 모니터 팝아웃 포털 워크스페이스를 렌더링합니다.
 */
export function Step24PopoutPortalExample() {
  return (
    <RedDokia
      // [EN] Registered popout control & monitor views
      // [KO] 등록된 팝아웃 컨트롤 및 모니터 뷰 목록
      views={step24ViewsSchema}
      // [EN] Two-column layout with center stage and side monitor group
      // [KO] 센터 스테이지와 보조 모니터 그룹으로 구성된 2단 레이아웃
      defaultLayout={step24LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step24PopoutPortalExample;
