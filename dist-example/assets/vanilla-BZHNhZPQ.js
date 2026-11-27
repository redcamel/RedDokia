var e=`import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Multi-Monitor OS Browser Window Popout workspace.
 * [KO] 탭 또는 그룹을 독립 OS 브라우저 창으로 분리(\`popoutView\`, \`popoutGroup\`)하는 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
`;export{e as default};