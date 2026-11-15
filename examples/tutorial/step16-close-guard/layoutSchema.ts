import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single `center` group with one unsaved protected tab and one clean immediately-closable tab.
 * [KO] 미저장 닫기 보호 탭 1개와 즉시 닫기가 가능한 저장 완료 탭 1개를 `center`에 배치합니다.
 */
export const step16LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] 'guard-unsaved-doc' triggers the async close guard; 'guard-clean-doc' closes immediately
  // [KO] 'guard-unsaved-doc'은 닫을 때 비동기 확인 모달을 띄우며, 'guard-clean-doc'은 즉시 닫힘
  center: ['guard-unsaved-doc', 'guard-clean-doc'],
};
