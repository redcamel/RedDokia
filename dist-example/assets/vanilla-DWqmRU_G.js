var e=`import { RedDokia } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the workbench shell configured via \`layoutSchema\` (\`topBar\` & \`statusBar\`) directly into \`container\`.
 * [KO] \`layoutSchema\`에 선언된 \`topBar\` 및 \`statusBar\` 구성을 \`container\`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
`;export{e as default};