var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Tear off tabs into Floating Windows (\`floatView\` or \`Alt + Drag\`) while preserving live component state (Zero-Unmount Keep-Alive).
 * [KO] 탭을 플로팅 창으로 분리(\`floatView\` 또는 \`Alt + 드래그\`)하거나 재도킹해도 컴포넌트 내부 상태(카운터·입력값)가 초기화되지 않고 유지됩니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['stateful-canvas', 'floating-deck'],
  rightTopEdgeBar: {
    children: ['dock-target'],
    size: 280,
  },
};
`;export{e as default};