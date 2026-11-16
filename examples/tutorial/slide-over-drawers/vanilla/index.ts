import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts an IDE workspace comparing a docked sidebar (`leftTopEdgeBar`) with a Slide-Over Drawer (`drawer: true`) directly into `container`.
 * [KO] 고정 그리드 사이드바(`leftTopEdgeBar`)와 중앙 화면을 가리지 않는 슬라이드 오버 드로어(`drawer: true`)를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
