import { RedDokia } from 'reddokia/react';
import { step04LayoutSchema } from '../../layoutSchema';
import { step04ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the constrained 3-column workspace (`minSize`, `maxSize`, `fixed`, `snap`) in React.
 * [KO] React 환경에서 크기 제약(`minSize`/`maxSize`), 고정 픽셀(`fixed`), 자동 스냅(`snap`) 워크스페이스를 렌더링합니다.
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
