var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts an IDE workspace with peripheral EdgeBar tool sidebars (\`leftTopEdgeBar\`, \`leftBottomEdgeBar\`, \`rightTopEdgeBar\`, \`bottomLeftEdgeBar\`).
 * [KO] \`leftTopEdgeBar\`, \`leftBottomEdgeBar\`, \`rightTopEdgeBar\`, \`bottomLeftEdgeBar\`로 선언한 외곽 툴 윈도우 사이드바 워크스페이스를 렌더링합니다.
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