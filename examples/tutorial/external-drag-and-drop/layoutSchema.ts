import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Workspace for external widget palette pointer drag (`startExternalDrag`).
 * [KO] 외부 위젯 팔레트 포인터 드래그(`startExternalDrag`)를 시연하는 워크스페이스입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['dropped-widget'],
  rightTopEdgeBar: {
    children: ['drop-guide'],
    size: 260,
  },
};
