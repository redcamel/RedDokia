var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Multi-Monitor OS Browser Window Popout workspace in React.
 * [KO] 탭 또는 그룹을 독립 OS 브라우저 창(\`window.open\`)으로 분리(\`popoutView\`, \`popoutGroup\`)하고 본체로 복귀(\`dockBackPopoutView\`)합니다.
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