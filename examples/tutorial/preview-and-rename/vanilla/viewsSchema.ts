import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import FileTreePanel from './FileTreePanel';
import DocumentPanel from './DocumentPanel';

/**
 * [EN] View registry mapping the File Tree and 4 renamable/previewable Document tabs to pure DOM mount handlers.
 * [KO] 파일 트리 및 4개의 프리뷰/이름 변경 가능 문서 탭을 순수 DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'file-tree',
    title: 'File Tree',
    icon: RedDokiaIcons.FolderTree,
    component: FileTreePanel,
  },
  {
    id: 'readme',
    title: 'Document (Permanent)',
    icon: RedDokiaIcons.BookOpen,
    renamable: true,
    component: DocumentPanel,
  },
  {
    id: 'file-a',
    title: 'Document A',
    icon: RedDokiaIcons.FileCode,
    preview: true,
    renamable: true,
    component: DocumentPanel,
  },
  {
    id: 'file-b',
    title: 'Document B',
    icon: RedDokiaIcons.Sparkles,
    preview: true,
    renamable: true,
    component: DocumentPanel,
  },
  {
    id: 'file-c',
    title: 'Document C',
    icon: RedDokiaIcons.Cpu,
    preview: true,
    renamable: true,
    component: DocumentPanel,
  },
];
