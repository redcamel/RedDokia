import { RedDokia } from 'reddokia/react';
import { step02LayoutSchema } from '../layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a 3-pane horizontal & vertical split workspace using `{ left, right, rightBottom }`.
 * [KO] `{ left, right, rightBottom }`으로 좌측 패널과 우측 상·하단 3분할 워크스페이스를 렌더링합니다.
 */
export function Step02BasicSplitExample() {
  return (
    <RedDokia
      views={step02ViewsSchema}
      layout={step02LayoutSchema}
    />
  );
}

export default Step02BasicSplitExample;
