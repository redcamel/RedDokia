import { RedDokia } from 'reddokia/react';
import { step25LayoutSchema } from '../../layoutSchema';
import { step25ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 25 Auto-Persistence workspace in React with `storageKey` and `storageVersion`.
 * [KO] `storageKey`와 `storageVersion`을 설정하여 React 환경에서 자동 영속화 워크스페이스를 렌더링합니다.
 */
export function Step25AutoPersistenceExample() {
  return (
    <RedDokia
      views={step25ViewsSchema}
      defaultLayout={step25LayoutSchema}
      // [EN] Automatic localStorage key and schema version guard
      // [KO] 자동 localStorage 저장 키 및 스키마 버전 가드 설정
      storageKey="reddokia-tutorial-step25"
      storageVersion="v1"
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step25AutoPersistenceExample;
