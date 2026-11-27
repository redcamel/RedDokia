var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Persistence Studio: combines \`storageKey\` auto-save and \`exportLayoutJson()\` / \`importLayoutJson()\`.
 * [KO] 자동 저장(\`storageKey\`)과 JSON 스냅샷 직렬화(\`exportLayoutJson\` / \`importLayoutJson\`)를 한곳에서 제어합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['persistence-studio'],
    size: 340,
  },
  contents: ['sandbox-a', 'sandbox-b'],
  rightTopEdgeBar: {
    children: ['sandbox-c'],
    size: 240,
  },
};
`;export{e as default};