import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 04: 보호된 메인 작업 영역 (centerStage: true)
 * - 중앙 그룹: centerStage: true -> 모든 탭을 닫아도 빈 에디터 홀더가 유지됨 (emptyBehavior: 'keep')
 * - 우측 보조 그룹: 일반 그룹 -> 모든 탭을 닫으면 그룹이 즉시 정리(prune)되어 중앙 영역이 확장됨
 */
export const step04Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      size: 650,
      centerStage: true,
      views: ['doc-main', 'doc-sub']
    },
    {
      size: 350,
      views: ['aux-preview']
    }
  ]
};
