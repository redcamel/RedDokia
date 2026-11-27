var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mini Canvas Editor showcase combining a desktop TopBar, Undo/Redo History, HiDPI \`<canvas>\`, Transform Inspector, and JSON Save/Restore monitor.
 * [KO] 상단 메뉴바(TopBar), 히스토리(Undo/Redo), HiDPI 캔버스, 트랜스폼 인스펙터, JSON 저장·복원 패널을 결합한 미니 캔버스 에디터 쇼케이스입니다.
 */
export default function App() {
  return <RedDokia views={viewsSchema} layout={layoutSchema} />;
}
`;export{e as default};