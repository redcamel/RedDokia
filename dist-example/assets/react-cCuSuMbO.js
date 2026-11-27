var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the workbench shell configured via \`layoutSchema\` (\`topBar\` & \`statusBar\`) in React.
 * [KO] \`layoutSchema\`에 선언된 \`topBar\` 및 \`statusBar\` 구성을 React 환경에서 렌더링합니다.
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