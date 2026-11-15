import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Place 'qs-welcome' on the left and 'qs-inspector' in the center.
 * [KO] 좌측(`left`)에 인사말 패널, 중앙(`center`)에 프리뷰 패널을 배치합니다.
 */
export const step01LayoutSchema: RedDokiaLayoutSchema = {
  left: ['qs-welcome'],
  center: ['qs-inspector'],
};
