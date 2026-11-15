import { RedDokiaGrid } from 'reddokia/react';
import { step03LayoutSchema } from '../../layoutSchema';
import { step03ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a 2×2 quad grid where dragging the center intersection (+) resizes all 4 panes at once.
 * [KO] 중앙 십자(+) 교차점을 드래그해 4개 패널을 동시에 조절하는 2×2 4분할 그리드를 렌더링합니다.
 */
export function Step03NestedCornerExample() {
  return (
    <RedDokiaGrid
      views={step03ViewsSchema}
      defaultLayout={step03LayoutSchema}
    />
  );
}

export default Step03NestedCornerExample;
