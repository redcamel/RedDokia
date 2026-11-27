var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import GroupActions from './GroupActions';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a workspace with custom group header action buttons (\`renderGroupActions\`) in React.
 * [KO] React 환경에서 그룹 헤더 우측 커스텀 액션 슬롯(\`renderGroupActions\`)을 렌더링합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      renderGroupActions={GroupActions}
    />
  );
}
`;export{e as default};