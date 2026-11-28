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
  // [EN] Receive a 1-frame batched viewId-keyed map (size, coords, host DOM `element`) outside RedDokia
  // [KO] RedDokia 외부 호스트에서 변경된 뷰의 크기·좌표·호스트 DOM(`element`)을 1프레임 배치 객체로 수신
  onViewResize(events) {
    console.log('[onViewResize]', events);
  },
});
