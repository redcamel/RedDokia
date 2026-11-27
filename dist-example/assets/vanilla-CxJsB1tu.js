var e=`import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a 2-pane split workspace directly into \`container\`.
 * [KO] \`views\`(패널 목록)와 \`layout\`(초기 배치)만 전달하여 2단 분할 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
`;export{e as default};