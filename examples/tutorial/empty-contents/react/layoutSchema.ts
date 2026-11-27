import type { RedDokiaLayoutSchema } from 'reddokia';
import EmptyContents from './EmptyContents';

/**
 * [EN] Renders `emptyContents` automatically when all tabs inside `contents` are closed.
 * [KO] `contents` 내부의 탭을 모두 닫았을 때 커스텀 빈 화면(`emptyContents`)을 표시합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: ['main-doc', 'readme-doc'],
    // [EN] Custom welcome screen rendered when every tab in `contents` is closed
    // [KO] `contents`의 모든 탭이 닫혔을 때 표시할 커스텀 시작 화면 컴포넌트
    emptyContents: EmptyContents,
  },
};
