/**
 * [EN] Declares `layout.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `layout.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import type { RedDokiaLayoutSchema } from 'reddokia';
import EmptyContents from './EmptyContents.svelte';

export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: ['main-doc', 'readme-doc'],
    emptyContents: EmptyContents,
  },
};
