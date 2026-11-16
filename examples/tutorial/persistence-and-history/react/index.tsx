import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Combines `storageKey` auto-save, `exportLayoutJson()` / `importLayoutJson()`, and `undoLayout()` / `redoLayout()` (`Alt+Z`).
 * [KO] `storageKey` 자동 영속화, JSON 스냅샷 내보내기/불러오기, 레이아웃 Undo/Redo(`Alt+Z`)를 통합 시연합니다.
 */
export function yExample() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      storageKey="reddokia-tutorial-persistence"
      storageVersion="v1"
    />
  );
}

export default yExample;
