import type { RedDokiaViewSchema } from 'reddokia';
import ExternalControlledPanel from './ExternalControlledPanel.vue';

/**
 * [EN] View registry mapping the 3 columns (`ext-nav`, `ext-editor`, `ext-preview`) to the Vue 3 SFC (`.vue`).
 * [KO] 3열 뷰 ID(`ext-nav`, `ext-editor`, `ext-preview`)를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step20ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'ext-nav',
    title: 'Project Nav',
    icon: 'ListTree',
    component: ExternalControlledPanel,
  },
  {
    id: 'ext-editor',
    title: 'Main Code Stage',
    icon: 'Code2',
    component: ExternalControlledPanel,
  },
  {
    id: 'ext-preview',
    title: 'Live Canvas',
    icon: 'Monitor',
    component: ExternalControlledPanel,
  },
];
