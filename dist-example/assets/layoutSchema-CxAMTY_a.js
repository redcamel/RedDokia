var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Compares a normal editable group against a locked, chromeless preview group (\`showHeader: false\`, \`locked: true\`).
 * [KO] 일반 편집 그룹과 탭 바 숨김(\`showHeader: false\`)·드롭/닫기 잠금(\`locked: true\`)이 적용된 고정 프리뷰 그룹을 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      ['editable-doc'],
      {
        id: 'kiosk-preview',
        children: ['locked-preview'],
        size: 320,
        showHeader: false,
        locked: true,
      },
    ],
  },
};
`;export{e as default};