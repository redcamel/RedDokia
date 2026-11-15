import { RedDokia } from 'reddokia/react';
import { step15LayoutSchema } from '../layoutSchema';
import { step15ViewsSchema } from './viewsSchema';

/**
 * [EN] Combines `storageKey` auto-save, `exportLayoutJson()` / `importLayoutJson()`, and `undoLayout()` / `redoLayout()` (`Alt+Z`).
 * [KO] `storageKey` 자동 영속화, JSON 스냅샷 내보내기/불러오기, 레이아웃 Undo/Redo(`Alt+Z`)를 통합 시연합니다.
 */
export function Step15PersistenceAndHistoryExample() {
  return (
    <RedDokia
      views={step15ViewsSchema}
      layout={step15LayoutSchema}
      storageKey="reddokia-tutorial-step15"
      storageVersion="v1"
    />
  );
}

export default Step15PersistenceAndHistoryExample;
