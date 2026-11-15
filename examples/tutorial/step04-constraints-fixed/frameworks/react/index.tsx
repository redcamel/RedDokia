import { RedDokia } from 'reddokia/react';
import { step04LayoutSchema } from '../../layoutSchema';
import { step04ViewsSchema } from './viewsSchema';

/**
 * [EN] Renders the constrained 3-column workspace (`minSize`, `maxSize`, `fixed: true`, `snap: true`).
 * [KO] 최소/최대 크기 제한(`minSize`/`maxSize`), 고정 픽셀 사이드바(`fixed: true`), 자동 접힘(`snap: true`)이 적용된 워크스페이스입니다.
 */
export function Step04ConstraintsFixedExample() {
  return (
    <RedDokia
      views={step04ViewsSchema}
      defaultLayout={step04LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step04ConstraintsFixedExample;
