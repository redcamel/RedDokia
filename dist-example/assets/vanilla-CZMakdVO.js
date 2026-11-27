var e=`import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the tear-off floating windows (\`floatView\`) and zero-unmount state preservation workspace.
 * [KO] 플로팅 창 분리(\`floatView\`)와 Zero-Unmount 상태 보존 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
`;export{e as default};