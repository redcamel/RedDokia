import { RedDokia } from 'reddokia/react';
import { step02LayoutSchema } from '../../layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the nested Row/Col split workspace in React.
 * [KO] React 환경에서 가로(row)·세로(col) 중첩 분할 워크스페이스를 렌더링합니다.
 */
export function Step02BasicSplitExample() {
  return (
    <RedDokia
      // [EN] Registered panel metadata & React components
      // [KO] 등록된 패널 메타데이터 및 React 컴포넌트 목록
      views={step02ViewsSchema}
      // [EN] Nested row + col split layout tree
      // [KO] 가로(row) + 세로(col) 중첩 분할 레이아웃 트리
      defaultLayout={step02LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step02BasicSplitExample;
