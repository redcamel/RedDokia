import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [KO] 반환된 `dock` 인스턴스에서 포커스 이동, Zen 최대화, 동적 파라미터 탭 생성(`openView`)을 직접 호출합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});

// Example external controller calls:
// dock.splitGroup(undefined, 'horizontal');
// dock.toggleMaximizeGroup('contents');
// dock.openView('entity-dragon', { templateId: 'entity-template', params: { entityName: 'DragonBoss', hp: 950 } });
