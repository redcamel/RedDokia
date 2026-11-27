var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Multi-tab Markdown Note IDE showcase combining dynamic editor tabs, per-note dirty state, and real-time split preview.
 * [KO] 동적 마크다운 에디터 탭, 문서별 dirty 상태, 실시간 분할 프리뷰를 결합한 멀티 탭 마크다운 노트 IDE 쇼케이스입니다.
 */
export default function App() {
  return <RedDokia views={viewsSchema} layout={layoutSchema} />;
}
`;export{e as default};