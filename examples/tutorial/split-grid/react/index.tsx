import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a 2×2 multi-split grid with a 4-way center (+) resize intersection in React.
 * [KO] React 환경에서 2×2 다중 분할 그리드와 정중앙 십자(+) 4방향 동시 리사이즈를 렌더링합니다.
 */
export function dExample() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
    />
  );
}

export default dExample;
