import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts an IDE workspace combining an EdgeBar docked sidebar (`edgeBar: true`) and a Slide-Over Drawer (`drawer: true`).
 * [KO] `layoutSchema`에서 선언한 EdgeBar 사이드바(`edgeBar: true`)와 슬라이드 오버 드로어(`drawer: true`) 워크스페이스를 렌더링합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
    />
  );
}
