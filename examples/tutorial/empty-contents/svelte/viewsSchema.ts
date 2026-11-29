/**
 * [EN] Declares `contents.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `contents.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import { type RedDokiaViewSchema } from 'reddokia';
import fileCodeIcon from '../../../common/icons/file-code.svg?raw';
import fileTextIcon from '../../../common/icons/file-text.svg?raw';
import DocumentPanel from './DocumentPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'main-doc',
    title: 'Document A',
    icon: fileCodeIcon,
    component: DocumentPanel,
  },
  {
    id: 'readme-doc',
    title: 'README.md',
    icon: fileTextIcon,
    component: DocumentPanel,
  },
];
