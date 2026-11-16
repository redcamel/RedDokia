import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Standard 4-Zone IDE Layout (`left`, `center`, `right`, `bottom`) with Multi-Tab Groups.
 * [KO] 멀티 탭 그룹(`views` 배열, `activeViewId`) 및 표준 4영역(`left`, `center`, `right`, `bottom`) 배치 예제입니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
    />
  );
}
