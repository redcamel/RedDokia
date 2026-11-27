var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts a 3-column workspace demonstrating \`fixed\`, \`minSize\`, \`maxSize\`, and \`snap\` in React.
 * [KO] React 환경에서 고정 폭(\`fixed\`), 최소/최대 크기(\`minSize\`, \`maxSize\`), 드래그 스냅 접기(\`snap\`)를 시연합니다.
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