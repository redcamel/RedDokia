import { RedDokia } from 'reddokia/react';
import { step12LayoutSchema } from '../../layoutSchema';
import { step12ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the VS Code-style Preview Tab (italic) vs Permanent Tab Promotion workspace in React.
 * [KO] React 환경에서 VS Code 스타일 프리뷰 탭(이탤릭) 및 영구 탭 승격 워크스페이스를 렌더링합니다.
 */
export function Step12PreviewTabExample() {
  return (
    <RedDokia
      // [EN] Registered explorer & preview document views
      // [KO] 등록된 탐색기 및 프리뷰 문서 뷰 목록
      views={step12ViewsSchema}
      // [EN] Explorer + Center Editor Stage layout
      // [KO] 탐색기 + 중앙 에디터 스테이지 레이아웃
      defaultLayout={step12LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step12PreviewTabExample;
