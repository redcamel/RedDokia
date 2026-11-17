import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts an IDE workspace with peripheral EdgeBar tool sidebars (`leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`, `bottomLeftEdgeBar`) directly into `container`.
 * [KO] `leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`, `bottomLeftEdgeBar`로 선언한 외곽 툴 윈도우 사이드바 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
});
