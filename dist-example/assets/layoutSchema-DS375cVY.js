var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Configure \`size\`, \`minSize\`, \`maxSize\`, \`fixed\`, and \`snap\` on split groups inside \`contents\` (\`type\` defaults to \`'row'\`).
 * [KO] \`contents\` 내부의 각 분할 그룹에 고정 폭(\`fixed\`), 최소/최대 크기(\`minSize\`, \`maxSize\`), 끝까지 밀어 접기(\`snap\`)를 설정합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      {
        children: ['fixed-nav'],
        size: 220,
        minSize: 170,
        maxSize: 320,
        fixed: true,
      },
      {
        children: ['elastic-stage'],
        minSize: 260,
      },
      {
        children: ['snap-inspector'],
        size: 240,
        minSize: 180,
        maxSize: 360,
        snap: true,
      },
    ],
  },
};
`;export{e as default};