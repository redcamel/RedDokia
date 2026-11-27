var e=`import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts nested \`type: 'col'\` and \`type: 'row'\` splits inside \`contents\`.
 * [KO] \`contents\` 내부의 \`type: 'col'\`(수직 분할)과 \`type: 'row'\`(수평 분할) 중첩 그리드를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
`;export{e as default};