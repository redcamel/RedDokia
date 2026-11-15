import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single `center` group with a dirty-tracked document tab and a live badge-counter diagnostics tab.
 * [KO] 미저장 표시(dirty ●)를 추적하는 문서 탭과 실시간 숫자 배지(badge)를 표시하는 진단 탭으로 구성된 레이아웃입니다.
 */
export const step15LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] 'dirty-doc' starts with dirty: true; 'dirty-problems' starts with badge: 3
  // [KO] 'dirty-doc'은 미저장(dirty: true) 상태, 'dirty-problems'는 배지(badge: 3) 상태로 시작
  center: ['dirty-doc', 'dirty-problems'],
};
