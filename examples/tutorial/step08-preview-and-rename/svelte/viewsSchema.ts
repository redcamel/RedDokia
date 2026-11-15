import type { RedDokiaViewSchema } from 'reddokia';
import FileTreePanel from './FileTreePanel.svelte';
import DocumentPanel from './DocumentPanel.svelte';

/**
 * [EN] View registry mapping the Explorer and 4 renamable/previewable document tabs to Svelte 5 components (`.svelte`).
 * [KO] 파일 탐색기 및 4개의 프리뷰/이름 변경 가능 문서 탭을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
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
