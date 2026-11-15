import type { RedDokiaViewSchema } from 'reddokia';
import InlineRenamePanel from './InlineRenamePanel.svelte';

/**
 * [EN] View registry mapping 2 renamable shader tabs and 1 locked tab to the Svelte 5 component (`.svelte`).
 * [KO] 이름 변경 가능 탭 2개와 잠긴 탭 1개를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step13ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'ren-shader-a',
    title: 'Untitled_Pass.wgsl',
    icon: 'Sparkles',
    renamable: true,
    component: InlineRenamePanel,
  },
  {
    id: 'ren-shader-b',
    title: 'PostFX_Bloom.wgsl',
    icon: 'Wand2',
    renamable: true,
    component: InlineRenamePanel,
  },
  {
    id: 'ren-locked-config',
    title: 'readonly.lock',
    icon: 'Lock',
    renamable: false,
    closable: false,
    component: InlineRenamePanel,
  },
];
