import { RedDokiaGrid } from 'reddokia/react';
import { step02LayoutSchema } from '../../layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a horizontal (`row`) and vertical (`col`) split grid.
 * [KO] 가로(`row`)와 세로(`col`) 분할을 조합한 워크스페이스를 렌더링합니다.
 */
export function Step02BasicSplitExample() {
  return (
    <RedDokiaGrid
      views={step02ViewsSchema}
      defaultLayout={step02LayoutSchema}
    />
  );
}

export default Step02BasicSplitExample;
