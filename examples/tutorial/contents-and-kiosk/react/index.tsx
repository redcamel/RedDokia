import { RedDokia } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a workspace combining `renderEmptyContents` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`).
 * [KO] `renderEmptyContents` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 함께 시연합니다.
 */
export default function App() {
  return <RedDokia views={viewsSchema} layout={layoutSchema} />;
}
