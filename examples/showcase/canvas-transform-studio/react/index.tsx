import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Showcase combining a continuously rotating HiDPI `<canvas>` rectangle with a dockable/floatable transform inspector panel.
 * [KO] 계속 회전하는 HiDPI 캔버스 사각형과 도킹·플로팅 가능한 실시간 트랜스폼 인스펙터 패널을 결합한 쇼케이스입니다.
 */
export default function App() {
  return <RedDokia views={viewsSchema} layout={layoutSchema} />;
}
