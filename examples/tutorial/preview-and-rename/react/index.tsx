import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Italic Preview Tab (`preview: true`) & Runtime Tab Title Update (`updateView`) workspace in React.
 * [KO] React 환경에서 이탤릭 프리뷰 탭(`preview: true`) 승격 및 `updateView()`를 통한 탭 제목 변경 워크스페이스를 렌더링합니다.
 */
export default function App() {
  return <RedDokia views={viewsSchema} layout={layoutSchema} />;
}
