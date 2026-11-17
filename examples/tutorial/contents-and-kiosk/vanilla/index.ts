import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a workspace combining `contentsStage: true` (`renderEmptyContents`) with a headerless locked kiosk pane (`showHeader: false`, `locked: true`) directly into `container`.
 * [KO] `contentsStage: true`(`renderEmptyContents`) 보호 그룹과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  renderEmptyContents: (emptyContainer) => {
    emptyContainer.innerHTML = `
      <div style="padding: 24px; text-align: center">
        <h3>Protected Contents Stage Stays Open</h3>
        <p>
          Unlike normal groups, a <code>contentsStage: true</code> group stays
          open when all tabs are closed and renders <code>renderEmptyContents</code>.
        </p>
      </div>
    `;
  },
});
