import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Connects `onViewResize` telemetry with panel-level `width`/`height` and `isActive`/`visible` lifecycle updates in Vanilla JS.
 * [KO] Vanilla JS에서 `onViewResize` 이벤트와 패널 내부 `width`/`height`·`isActive`/`visible` 라이프사이클을 연결합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  onViewResize(evt) {
    console.log(
      `[onViewResize] ${evt.viewId} → ${Math.round(evt.width)}×${Math.round(evt.height)}px`
    );
  },
});
