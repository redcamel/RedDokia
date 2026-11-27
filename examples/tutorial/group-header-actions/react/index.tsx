import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import GlobalActions from './GlobalActions';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a workspace with custom group header action buttons (`groupActions`) in React.
 * [KO] React 환경에서 그룹 헤더 우측 커스텀 액션 슬롯(`groupActions`)을 렌더링합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      groupActions={GlobalActions}
    />
  );
}
