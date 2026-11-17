import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a workspace combining `contentsStage: true` (`renderEmptyContents`) with a headerless locked kiosk pane (`showHeader: false`, `locked: true`).
 * [KO] `contentsStage: true`(`renderEmptyContents`) 보호 그룹과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 시연합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      renderEmptyContents={() => (
        <div style={{ padding: 24, textAlign: 'center' }}>
          <h3>Protected Contents Stage Stays Open</h3>
          <p>
            Unlike normal groups, a <code>contentsStage: true</code> group stays
            open when all tabs are closed and renders{' '}
            <code>renderEmptyContents</code>.
          </p>
        </div>
      )}
    />
  );
}
