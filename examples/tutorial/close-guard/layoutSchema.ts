import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two side-by-side panels so you can compare the async close guard on 'unsaved-doc' (left, dirty ●) against immediate closing on 'clean-doc' (right).
 * [KO] 좌측 미저장 탭('unsaved-doc' ●, 닫기 확인 모달)과 우측 일반 탭('clean-doc', 즉시 닫힘)을 좌·우 2패널로 나란히 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] 'unsaved-doc' triggers the async close guard; 'clean-doc' closes immediately
  // [KO] 'unsaved-doc'은 닫을 때 비동기 확인 모달을 띄우며, 'clean-doc'은 즉시 닫힘
  contents: {
    children: [['unsaved-doc'], ['clean-doc']],
  },
};
