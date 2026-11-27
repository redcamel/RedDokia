var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts nested \`type: 'col'\` and \`type: 'row'\` splits inside \`contents\`.
 * [KO] \`contents\` 내부의 \`type: 'col'\`(수직 분할)과 \`type: 'row'\`(수평 분할) 중첩 그리드를 렌더링합니다.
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