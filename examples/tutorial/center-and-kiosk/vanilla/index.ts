import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a workspace combining `renderEmptyCenter` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`) directly into `container`.
 * [KO] `renderEmptyCenter` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  renderEmptyCenter: (emptyContainer, controller) => {
    emptyContainer.innerHTML = `
      <div style="padding: 24px; text-align: center">
        <h3>Center Stage Stays Open</h3>
        <p>
          Unlike sidebars, <code>center</code> remains open when all document
          tabs are closed and renders <code>renderEmptyCenter</code>.
        </p>
        <div style="display: flex; gap: 8px; justify-content: center">
          <button type="button" data-reopen>Reopen Document A</button>
          <button type="button" data-reset>Reset Layout</button>
        </div>
      </div>
    `;
    emptyContainer
      .querySelector('[data-reopen]')!
      .addEventListener('click', () => {
        controller.openView('main-doc', 'center');
      });
    emptyContainer
      .querySelector('[data-reset]')!
      .addEventListener('click', () => {
        controller.resetLayout();
      });
  },
});
