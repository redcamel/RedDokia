import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Multi-Tab Groups inside `contents` (`children` array, `activeViewId`, `icon`, `closable`).
 * [KO] `contents` 내부 멀티 탭 그룹(`children` 배열, `activeViewId`, `icon`, `closable`) 구성 예제입니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
    />
  );
}
