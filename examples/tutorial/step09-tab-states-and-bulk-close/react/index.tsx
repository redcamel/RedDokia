import { RedDokia } from 'reddokia/react';
import { step09LayoutSchema } from '../layoutSchema';
import { step09ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Pinned Tabs (`pinned`), Dirty Indicator (`dirty`), Live Badges (`badge`), and Bulk Close (`closeSavedViews`) workspace in React.
 * [KO] React 환경에서 고정 탭(`pinned`), 미저장 도트(`dirty`), 실시간 배지(`badge`), 일괄 닫기(`closeSavedViews`) 워크스페이스를 렌더링합니다.
 */
export function Step09TabStatesAndBulkCloseExample() {
  return (
    <RedDokia
      views={step09ViewsSchema}
      layout={step09LayoutSchema}
    />
  );
}

export default Step09TabStatesAndBulkCloseExample;
