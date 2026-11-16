import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a workspace combining `renderEmptyContents` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`).
 * [KO] `renderEmptyContents` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 함께 시연합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      renderEmptyContents={() => (
        <div style={{ padding: 24, textAlign: 'center' }}>
          <h3>Contents Stage Stays Open</h3>
          <p>
            Unlike sidebars, <code>contents</code> remains open when all document
            tabs are closed and renders <code>renderEmptyContents</code>.
          </p>
        </div>
      )}
    />
  );
}
