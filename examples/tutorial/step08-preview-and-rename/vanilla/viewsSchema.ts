import type { RedDokiaViewSchema } from 'reddokia';
import FileTreePanel from './FileTreePanel';
import DocumentPanel from './DocumentPanel';

/**
 * [EN] View registry mapping the Explorer and 4 renamable/previewable document tabs to Vanilla DOM mount handlers.
 * [KO] 파일 탐색기 및 4개의 프리뷰/이름 변경 가능 문서 탭을 순수 DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
 */
export const step08ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'file-tree',
    title: 'Explorer',
    icon: 'FolderTree',
    component: FileTreePanel,
  },
  {
    id: 'readme',
    title: 'README.md',
    icon: 'BookOpen',
    renamable: true,
    component: DocumentPanel,
  },
  {
    id: 'file-a',
    title: 'CameraRig.ts',
    icon: 'FileCode',
    preview: true,
    renamable: true,
    component: DocumentPanel,
  },
  {
    id: 'file-b',
    title: 'PostProcess.wgsl',
    icon: 'Sparkles',
    preview: true,
    renamable: true,
    component: DocumentPanel,
  },
  {
    id: 'file-c',
    title: 'PhysicsWorld.ts',
    icon: 'Cpu',
    preview: true,
    renamable: true,
    component: DocumentPanel,
  },
];
