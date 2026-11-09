import { FileCode2, FolderTree, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  PreviewFileListPanel,
  PreviewMainGuidePanel,
  PreviewSampleItemPanel
} from './panels';

export const step08ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'preview-file-list',
    title: 'Explorer (Single vs Double)',
    icon: FolderTree,
    closable: false,
    component: PreviewFileListPanel
  },
  {
    id: 'preview-main-guide',
    title: 'Preview & Rename Guide',
    icon: Sparkles,
    closable: false,
    renamable: true,
    component: PreviewMainGuidePanel
  },
  {
    id: 'preview-sample-item',
    title: 'InitialPreview.ts',
    icon: FileCode2,
    preview: true,
    renamable: true,
    component: PreviewSampleItemPanel
  }
];
