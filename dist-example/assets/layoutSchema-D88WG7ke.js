var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Spawner sidebar (\`leftTopEdgeBar\`) + Editor stage (\`contents\`) + Inspector (\`rightTopEdgeBar\`) controlled via external \`ref\`/\`onReady\` and parameterized \`openView(id, { templateId, params })\`.
 * [KO] 외부 컨트롤러(\`ref\`/\`onReady\`)와 런타임 동적 탭 생성(\`openView(id, { templateId, params })\`)을 함께 시연하는 3컬럼 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['spawner'],
    size: 250,
  },
  contents: ['entity-template'],
  rightTopEdgeBar: {
    children: ['inspector'],
    size: 240,
  },
};

export const focusLayoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['spawner'],
    size: 250,
    collapsed: true,
  },
  contents: ['entity-template'],
  rightTopEdgeBar: {
    children: ['inspector'],
    size: 240,
    collapsed: true,
  },
};
`;export{e as default};