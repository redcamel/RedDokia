import { RedDokia } from 'reddokia/react';
import { step04LayoutSchema } from '../layoutSchema';
import { step04ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a workspace combining `renderEmptyCenter` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`).
 * [KO] `renderEmptyCenter` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 함께 시연합니다.
 */
export function Step04CenterAndKioskExample() {
  return (
    <RedDokia
      views={step04ViewsSchema}
      layout={step04LayoutSchema}
      renderEmptyCenter={({ controller }) => (
        <div style={{ padding: 24, textAlign: 'center' }}>
          <h3>Center Stage Stays Open</h3>
          <p>
            Unlike sidebars, <code>center</code> remains open when all document
            tabs are closed and renders <code>renderEmptyCenter</code>.
          </p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => controller.openView('main-doc', 'center')}
            >
              Reopen MainScene.tsx
            </button>
            <button type="button" onClick={() => controller.resetLayout()}>
              Reset Layout
            </button>
          </div>
        </div>
      )}
    />
  );
}

export default Step04CenterAndKioskExample;
