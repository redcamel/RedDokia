var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] \`{ contents, rightTopEdgeBar }\` layout with a Popout Control Deck in \`contents\` and a multi-tab monitor group in \`rightTopEdgeBar\`.
 * [KO] 중앙 팝아웃 제어 데크(\`contents\`)와 듀얼 모니터 OS 창으로 분리할 우측 모니터 탭 그룹(\`rightTopEdgeBar\`)으로 구성됩니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['control'],
  rightTopEdgeBar: {
    children: ['monitor-a', 'monitor-b'],
    size: 360,
  },
};
`;export{e as default};