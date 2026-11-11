import { RedDokia } from 'reddokia/react';
import { step28LayoutSchema } from '../../layoutSchema';
import { step28ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 28 Responsive Auto-Collapse workspace in React with `responsiveCollapse` enabled.
 * [KO] `responsiveCollapse` 옵션을 활성화하여 React 환경에서 반응형 자동 접힘 워크스페이스를 렌더링합니다.
 */
export function Step28ResponsiveCollapseExample() {
  return (
    <RedDokia
      views={step28ViewsSchema}
      defaultLayout={step28LayoutSchema}
      // [EN] Enable responsive edge-column auto-collapse with +32px hysteresis
      // [KO] +32px 히스테리시스가 적용된 반응형 엣지 컬럼 자동 접힘 활성화
      responsiveCollapse
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step28ResponsiveCollapseExample;
