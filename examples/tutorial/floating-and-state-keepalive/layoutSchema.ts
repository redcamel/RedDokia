import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Side-by-side 'stateful-counter' and 'floating-deck' panels so you can increment state and immediately click Float while preserving live component state (Zero-Unmount Keep-Alive).
 * [KO] 카운터 패널('stateful-counter')과 플로팅 컨트롤('floating-deck')을 좌·우 2패널로 나란히 배치해 카운터를 올린 뒤 바로 Float 버튼을 눌러 상태 유지를 체험합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [['stateful-counter'], ['floating-deck']],
  },
  rightTopEdgeBar: {
    children: ['dock-target'],
    size: 280,
  },
};
