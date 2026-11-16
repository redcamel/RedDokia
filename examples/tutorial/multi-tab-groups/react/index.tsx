import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Multi-Tab Groups & Standard 4-Zone IDE Layout (`left`, `center`, `right`, `bottom`).
 * [KO] 멀티 탭 그룹(`views` 배열, `active`) 및 표준 4영역(`left`, `center`, `right`, `bottom`) 배치 예제입니다.
 */
export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia views={viewsSchema} layout={layoutSchema} />
    </div>
  );
}
