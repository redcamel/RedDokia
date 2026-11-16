import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Demonstrates tear-off floating windows (`floatView` / `Alt + Drag`) and zero-unmount state preservation across splits and floating groups.
 * [KO] 플로팅 창 분리(`floatView` / `Alt + 드래그`)와 분할·재도킹 간 Zero-Unmount 컴포넌트 상태 보존을 시연합니다.
 */
export function eExample() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
    />
  );
}

export default eExample;
