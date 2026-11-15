import { RedDokia } from 'reddokia';
import { step13LayoutSchema } from '../layoutSchema';
import { step13ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Step 13 tear-off floating windows and zero-unmount state preservation workspace.
 * [KO] 플로팅 창 분리(`floatView`)와 Zero-Unmount 상태 보존 워크스페이스를 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: step13ViewsSchema,
  layout: step13LayoutSchema,
});
