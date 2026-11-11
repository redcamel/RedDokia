import { RedDokia } from 'reddokia/react';
import { step01LayoutSchema } from '../../layoutSchema';
import { step01ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the RedDokia workspace by connecting the view registry (`views`) and layout tree (`defaultLayout`).
 * [KO] 뷰 레지스트리(`views`)와 초기 레이아웃 스키마(`defaultLayout`)를 연결하여 워크스페이스를 렌더링합니다.
 */
export function Step01QuickstartExample() {
  return (
    <RedDokia
      // [EN] Registered panel metadata & components
      // [KO] 등록된 패널 메타데이터 및 컴포넌트 목록
      views={step01ViewsSchema}
      // [EN] Initial split & tab arrangement
      // [KO] 초기 화면 분할 및 탭 배치 구조
      defaultLayout={step01LayoutSchema}
      // [EN] Pure grid mode (hide outer chrome bars)
      // [KO] 순수 그리드 모드 (외곽 상단바·상태바·엣지바 숨김)
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step01QuickstartExample;
