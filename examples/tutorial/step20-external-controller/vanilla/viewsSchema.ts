import type { RedDokiaViewSchema } from 'reddokia';
import ExternalControlledPanel from './ExternalControlledPanel';

/**
 * [EN] View registry mapping the 3 columns (`nav`, `editor`, `preview`) to Vanilla DOM mount handlers.
 * [KO] 3열 뷰 ID(`nav`, `editor`, `preview`)를 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
 */
export const step20ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'nav',
    title: 'Project Nav',
    icon: 'ListTree',
    component: ExternalControlledPanel,
  },
  {
    id: 'editor',
    title: 'Main Code Stage',
    icon: 'Code2',
    component: ExternalControlledPanel,
  },
  {
    id: 'preview',
    title: 'Live Canvas',
    icon: 'Monitor',
    component: ExternalControlledPanel,
  },
];
