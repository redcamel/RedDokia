import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Receives batched `onViewResize(events)` telemetry (size, coordinates, and host DOM `element`) outside RedDokia in Vanilla TypeScript.
 * [KO] Vanilla TypeScript에서 RedDokia 외부 호스트로 1프레임 배치 `onViewResize(events)`(크기·좌표·호스트 DOM `element`)를 수신합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  onViewResize(events) {
    console.log('[onViewResize]', events);
  },
});
