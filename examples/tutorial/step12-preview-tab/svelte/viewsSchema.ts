import type { RedDokiaViewSchema } from 'reddokia';
import PrevDocumentPanel from './PrevDocumentPanel.svelte';
import PrevFileTreePanel from './PrevFileTreePanel.svelte';

/**
 * [EN] View registry mapping the explorer and preview/permanent document tabs to Svelte 5 components (`.svelte`).
 * [KO] 파일 탐색기와 프리뷰·영구 문서 탭 뷰 ID를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step12ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'prev-file-tree',
    title: 'Explorer',
    icon: 'FolderTree',
    defaultRole: 'tool',
    closable: false,
    component: PrevFileTreePanel,
  },
  {
    id: 'prev-pinned-readme',
    title: 'README.md',
    icon: 'BookOpen',
    preview: false,
    component: PrevDocumentPanel,
    params: {
      snippet: '# RedDokia Preview Tabs\nPermanent tabs stay open while browsing files.',
    },
  },
  {
    id: 'prev-file-a',
    title: 'renderer.ts',
    icon: 'FileCode',
    preview: true,
    component: PrevDocumentPanel,
    params: {
      snippet: 'export function renderFrame(dt: number) {\n  return dt * 0.016;\n}',
    },
  },
  {
    id: 'prev-file-b',
    title: 'cameraRig.ts',
    icon: 'FileCode',
    preview: true,
    component: PrevDocumentPanel,
    params: {
      snippet: 'export const DEFAULT_FOV = 55;\nexport const NEAR_PLANE = 0.1;',
    },
  },
  {
    id: 'prev-file-c',
    title: 'lighting.wgsl',
    icon: 'Sparkles',
    preview: true,
    component: PrevDocumentPanel,
    params: {
      snippet: '@fragment fn fs_main() -> @location(0) vec4<f32> {\n  return vec4<f32>(1.0);\n}',
    },
  },
];
