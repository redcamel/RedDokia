import { type RedDokiaViewSchema } from 'reddokia';
import fileTextIcon from '../../../common/icons/file-text.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import DropGuidePanel from './DropGuidePanel.svelte';
import DroppedFilePanel from './DroppedFilePanel.svelte';

/**
 * [EN] View registry containing the clonable `dropped-file` template and the `drop-guide` sidebar in Svelte 5.
 * [KO] Svelte 5에서 파일 드롭 시 복제되는 `dropped-file` 템플릿과 우측 `drop-guide` 안내 패널 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dropped-file',
    templateId: 'dropped-file',
    title: 'Welcome Drop Zone',
    icon: fileTextIcon,
    params: {
      source: 'Initial Workspace',
      fileName: 'README.md',
      mimeType: 'text/markdown',
      sizeKb: 4,
    },
    component: DroppedFilePanel,
  },
  {
    id: 'drop-guide',
    title: 'Drop Guide',
    icon: sparklesIcon,
    closable: false,
    component: DropGuidePanel,
  },
];
