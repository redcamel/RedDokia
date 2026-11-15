import { createRedDokiaGrid } from 'reddokia';
import { step01LayoutSchema } from '../../layoutSchema';
import { step01ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a 2-pane split workspace directly into `container`.
 * [KO] `views`(패널 목록)와 `defaultLayout`(초기 배치)만 전달하여 2단 분할 워크스페이스를 마운트합니다.
 */
export const dock = createRedDokiaGrid(container, {
  views: step01ViewsSchema,
  defaultLayout: step01LayoutSchema,
});
