import { RedDokia } from 'reddokia/react';
import { step03LayoutSchema } from '../layoutSchema';
import { step03ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a 3-column workspace demonstrating `fixed`, `minSize`, `maxSize`, and `snap` in React.
 * [KO] React 환경에서 고정 폭(`fixed`), 최소/최대 크기(`minSize`, `maxSize`), 드래그 스냅 접기(`snap`)를 시연합니다.
 */
export function Step03SizeConstraintsExample() {
  return (
    <RedDokia
      views={step03ViewsSchema}
      layout={step03LayoutSchema}
    />
  );
}

export default Step03SizeConstraintsExample;
