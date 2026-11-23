import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Runtime Layout Switching (`setLayout` & `resetLayout`) workspace in React.
 * [KO] React 환경에서 런타임 레이아웃 스키마 전환(`setLayout` 및 `resetLayout`) 워크스페이스를 렌더링합니다.
 */
export default function App() {
  return <RedDokia views={viewsSchema} layout={layoutSchema} />;
}
