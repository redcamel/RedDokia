var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a 2-pane split workspace by passing \`views\` and \`layout\`.
 * [KO] \`views\`(패널 목록)와 \`layout\`(초기 배치)만 전달하여 2단 분할 워크스페이스를 띄웁니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
    />
  );
}

`;export{e as default};