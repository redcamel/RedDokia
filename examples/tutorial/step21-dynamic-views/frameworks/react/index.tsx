import { RedDokia } from 'reddokia/react';
import { step21LayoutSchema } from '../../layoutSchema';
import { step21ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Dynamic Views & Parameterized Templates workspace in React.
 * [KO] React 환경에서 동적 뷰 등록 및 파라미터화된 템플릿 복제 워크스페이스를 렌더링합니다.
 */
export function Step21DynamicViewsExample() {
  return (
    <RedDokia
      // [EN] Static spawner + base template views (`templateId: 'dyn-template'`)
      // [KO] 정적 스포너 및 기본 템플릿 뷰(`templateId: 'dyn-template'`) 목록
      views={step21ViewsSchema}
      defaultLayout={step21LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step21DynamicViewsExample;
