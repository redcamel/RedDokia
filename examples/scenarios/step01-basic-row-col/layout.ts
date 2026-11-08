import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 01: 가장 단순한 2분할 선언 (Horizontal Row vs Vertical Col)
 * - id, cachedSize 등 내부 엔진 필드는 생략하고 순수 row/col과 views만 선언합니다.
 */
export const step01RowLayout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { size: 500, views: ['pane-a'] },
    { size: 500, views: ['pane-b'] }
  ]
};

export const step01ColLayout: RedDokiaLayoutSchema = {
  type: 'col',
  children: [
    { size: 500, views: ['pane-a'] },
    { size: 500, views: ['pane-b'] }
  ]
};
