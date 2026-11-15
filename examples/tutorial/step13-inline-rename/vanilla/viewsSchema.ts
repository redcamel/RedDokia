import type { RedDokiaViewSchema } from 'reddokia';
import InlineRenamePanel from './InlineRenamePanel';

/**
 * [EN] View registry mapping 2 renamable shader tabs and 1 locked tab to the Vanilla DOM mount handler.
 * [KO] 이름 변경 가능 탭 2개와 잠긴 탭 1개를 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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
