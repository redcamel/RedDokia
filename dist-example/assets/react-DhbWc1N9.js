var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Combines \`storageKey\` auto-save and \`exportLayoutJson()\` / \`importLayoutJson()\`.
 * [KO] \`storageKey\` 자동 영속화와 JSON 스냅샷 내보내기/불러오기를 시연합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      storageKey="reddokia-tutorial-persistence-v1"
    />
  );
}

`;export{e as default};