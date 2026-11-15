import { RedDokiaGrid } from 'reddokia/react';
import { step01LayoutSchema } from '../../layoutSchema';
import { step01ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a 2-pane split workspace by passing `views` and `defaultLayout`.
 * [KO] `views`(패널 목록)와 `defaultLayout`(초기 배치)만 전달하여 2단 분할 워크스페이스를 띄웁니다.
 */
export function Step01QuickstartExample() {
  return (
    <RedDokiaGrid
      views={step01ViewsSchema}
      defaultLayout={step01LayoutSchema}
    />
  );
}

export default Step01QuickstartExample;
