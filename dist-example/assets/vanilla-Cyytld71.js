var e=`import { RedDokia } from 'reddokia';
import { focusLayoutSchema, layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Controls splitting, Zen maximize, layout presets (\`setLayout\`), and parameterized dynamic tabs (\`openView\`) directly on the \`dock\` controller instance.
 * [KO] 반환된 \`dock\` 인스턴스에서 분할, Zen 최대화, 레이아웃 전환(\`setLayout\`), 동적 파라미터 탭 생성(\`openView\`)을 직접 처리합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});

export const applyFocusLayout = () => dock.setLayout(focusLayoutSchema);

// Example external controller calls:
// dock.splitGroup(undefined, 'horizontal');
// dock.toggleMaximizeGroup('contents');
// dock.toggleSidePanel('left');
// applyFocusLayout();
// dock.resetLayout();
// dock.openView('entity-dragon', {
//   templateId: 'entity-template',
//   targetGroupId: 'contents',
//   title: 'Dragon Boss',
//   params: { entityName: 'DragonBoss', hp: 950 },
// });
`;export{e as default};