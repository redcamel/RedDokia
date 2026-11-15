import { RedDokia } from 'reddokia';
import { step03LayoutSchema } from '../layoutSchema';
import { step03ViewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts a 3-column workspace demonstrating `fixed`, `minSize`, `maxSize`, and `snap` directly into `container`.
 * [KO] 고정 폭(`fixed`), 최소/최대 크기(`minSize`, `maxSize`), 드래그 스냅 접기(`snap`) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: step03ViewsSchema,
  layout: step03LayoutSchema,
});
