import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts an IDE workspace comparing a docked sidebar (`leftTopEdgeBar`) with a Slide-Over Drawer (`drawer: true`).
 * [KO] 고정 그리드 사이드바(`leftTopEdgeBar`)와 중앙 화면을 가리지 않는 슬라이드 오버 드로어(`drawer: true`)를 비교하는 워크스페이스입니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
    />
  );
}
