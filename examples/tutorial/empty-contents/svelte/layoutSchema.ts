/**
 * [EN] Declares `contents.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `contents.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import type { RedDokiaLayoutSchema } from 'reddokia';
import EmptyContents from './EmptyContents.svelte';

export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: ['main-doc', 'readme-doc'],
    // [EN] Custom welcome screen rendered when every tab in `contents` is closed
    // [KO] `contents`의 모든 탭이 닫혔을 때 표시할 커스텀 시작 화면 컴포넌트
    emptyContents: EmptyContents,
  },
};
