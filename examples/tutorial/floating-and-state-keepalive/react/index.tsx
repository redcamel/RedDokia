import { RedDokia } from 'reddokia/react';
import { layoutSchema, popoutFavicon } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Demonstrates tear-off floating windows (`floatView` / `Alt + Drag`), native pop-out windows (`popoutFavicon`), and zero-unmount state preservation.
 * [KO] 플로팅 창 분리(`floatView` / `Alt + 드래그`), 네이티브 팝아웃 창(`popoutFavicon`) 및 Zero-Unmount 컴포넌트 상태 보존을 시연합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      // [EN] Custom favicon applied to OS-level pop-out browser windows
      // [KO] OS 네이티브 팝아웃 브라우저 창에 적용할 커스텀 파비콘
      popoutFavicon={popoutFavicon}
    />
  );
}

