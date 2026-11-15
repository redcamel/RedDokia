import type { RedDokiaViewSchema } from 'reddokia';
import InlineRenamePanel from './InlineRenamePanel';

/**
 * [EN] View registry mapping 2 renamable shader tabs and 1 locked tab to the React panel component.
 * [KO] 이름 변경 가능 탭 2개와 잠긴 탭 1개를 React 함수 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step13ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'ren-shader-a',
    title: 'Untitled_Pass.wgsl',
    icon: 'Sparkles',
    // [EN] Enables inline rename via double-click, F2, or context menu
    // [KO] 탭 헤더 더블 클릭, F2, 우클릭 메뉴를 통한 인라인 이름 변경 활성화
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
    // [EN] Locks the tab title against inline edits
    // [KO] 인라인 탭 이름 편집 비활성화 (잠금)
    renamable: false,
    closable: false,
    component: InlineRenamePanel,
  },
];
