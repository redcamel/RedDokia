var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single \`contents\` group with one unsaved protected tab and one clean immediately-closable tab.
 * [KO] 미저장 닫기 보호 탭 1개와 즉시 닫기가 가능한 저장 완료 탭 1개를 \`contents\`에 배치합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] 'unsaved-doc' triggers the async close guard; 'clean-doc' closes immediately
  // [KO] 'unsaved-doc'은 닫을 때 비동기 확인 모달을 띄우며, 'clean-doc'은 즉시 닫힘
  contents: ['unsaved-doc', 'clean-doc'],
};
`;export{e as default};