import { RedDokia } from 'reddokia';
import { focusLayoutSchema, layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [KO] 반환된 `dock` 인스턴스에서 분할, Zen 최대화, 레이아웃 전환(`setLayout`), 동적 파라미터 탭 생성(`openView`)을 직접 호출합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});

export const applyFocusLayout = () => dock.setLayout(focusLayoutSchema);

// Example external controller calls:
// dock.splitGroup(undefined, 'horizontal');
// dock.toggleSidePanel('left');
// dock.toggleMaximizeGroup('contents');
// applyFocusLayout();
// dock.openView('entity-dragon', { templateId: 'entity-template', params: { entityName: 'DragonBoss', hp: 950 } });
// paletteChip.addEventListener('pointerdown', (e) => dock.startExternalDrag(e, { viewId: 'entity-drag-1', templateId: 'entity-template', title: 'Dragged Widget' }));
