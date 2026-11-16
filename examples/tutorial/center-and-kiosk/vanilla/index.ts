import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a workspace combining `renderEmptyContents` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`) directly into `container`.
 * [KO] `renderEmptyContents` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  renderEmptyContents: (emptyContainer) => {
    emptyContainer.innerHTML = `
      <div style="padding: 24px; text-align: center">
        <h3>Contents Stage Stays Open</h3>
        <p>
          Unlike sidebars, <code>contents</code> remains open when all document
          tabs are closed and renders <code>renderEmptyContents</code>.
        </p>
      </div>
    `;
  },
});
