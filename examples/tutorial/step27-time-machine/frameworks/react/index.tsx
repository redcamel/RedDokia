import { RedDokia } from 'reddokia/react';
import { step27LayoutSchema } from '../../layoutSchema';
import { step27ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 27 Layout Time Machine (Undo / Redo) workspace in React.
 * [KO] React 환경에서 Step 27 레이아웃 타임머신(Undo / Redo) 워크스페이스를 렌더링합니다.
 */
export function Step27TimeMachineExample() {
  return (
    <RedDokia
      // [EN] Registered Time Machine & sidebar views
      // [KO] 등록된 타임머신 및 사이드바 뷰 목록
      views={step27ViewsSchema}
      // [EN] Two-column layout with edge-docked sidebar and center stage
      // [KO] 엣지 슬롯 사이드바와 센터 스테이지로 구성된 2단 레이아웃
      defaultLayout={step27LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step27TimeMachineExample;
