import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts an IDE workspace combining an EdgeBar docked sidebar (`edgeBar: true`) and a Slide-Over Drawer (`drawer: true`) directly into `container`.
 * [KO] `layoutSchema`로 선언한 EdgeBar 사이드바(`edgeBar: true`)와 슬라이드 오버 드로어(`drawer: true`) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
