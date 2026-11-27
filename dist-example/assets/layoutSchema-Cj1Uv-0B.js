var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Workspace for external widget palette drag (\`startExternalDrag\`) and HTML5 / OS native file drop (\`onExternalNativeDrop\`).
 * [KO] 외부 위젯 팔레트 드래그(\`startExternalDrag\`)와 HTML5 / OS 로컬 파일 드롭(\`onExternalNativeDrop\`)을 시연하는 워크스페이스입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['dropped-widget'],
  rightTopEdgeBar: {
    children: ['drop-guide'],
    size: 270,
  },
};
`;export{e as default};