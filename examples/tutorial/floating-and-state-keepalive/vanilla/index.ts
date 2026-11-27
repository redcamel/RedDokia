import { RedDokia } from 'reddokia';
import { layoutSchema, popoutFavicon } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the tear-off floating windows (`floatView`), native pop-out (`popoutFavicon`), and zero-unmount state preservation workspace.
 * [KO] 플로팅 창 분리(`floatView`), 네이티브 팝아웃(`popoutFavicon`) 및 Zero-Unmount 상태 보존 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  // [EN] Custom favicon applied to OS-level pop-out browser windows
  // [KO] OS 네이티브 팝아웃 브라우저 창에 적용할 커스텀 파비콘
  popoutFavicon,
});
