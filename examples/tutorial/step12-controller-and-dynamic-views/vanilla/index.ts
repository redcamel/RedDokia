import { RedDokia } from 'reddokia';
import { step12LayoutSchema } from '../layoutSchema';
import { step12ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the workspace and drives `dock.focusAdjacentGroup()`, `dock.toggleMaximizeGroup()`, and `dock.openView()` directly.
 * [KO] 반환된 `dock` 인스턴스에서 포커스 이동, Zen 최대화, 동적 파라미터 탭 생성(`openView`)을 직접 호출합니다.
 */
export const dock = new RedDokia(container, {
  views: step12ViewsSchema,
  layout: step12LayoutSchema,
});

// Example external controller calls:
// dock.focusAdjacentGroup('right');
// dock.splitActiveGroup('horizontal');
// dock.moveActiveViewToAdjacentGroup('right');
// dock.toggleMaximizeGroup('center');
// dock.openView('entity-dragon', { templateId: 'entity-template', params: { entityName: 'DragonBoss', hp: 950 } });
