import { createRedDokia } from 'reddokia';
import { step06LayoutSchema } from '../../layoutSchema';
import { step06ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the 5-Corner peripheral EdgeSlot IDE shell directly into `container`.
 * [KO] 좌·우 EdgeBar 레일 및 하단 상태바와 연동되는 5-Corner 외곽 슬롯 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step06ViewsSchema,
  defaultLayout: step06LayoutSchema,
  showTopBar: false,
  showStatusBar: true,
});
