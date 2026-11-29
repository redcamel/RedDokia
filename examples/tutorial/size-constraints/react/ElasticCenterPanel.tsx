import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] Center group configured with `minSize: 260` that absorbs remaining viewport width. Uses `width` and `height` props to display live solved pixel dimensions.
 * [KO] 남은 뷰포트 폭을 유동적으로 흡수하는 중앙 그룹(`minSize: 260`)입니다. `width`와 `height` props로 실시간 계산된 픽셀 크기를 표시합니다.
 */
export default function ElasticCenterPanel({ width, height }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Elastic Center Stage</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Flexible center pane with <code>minSize: 260</code> (live:{' '}
        <strong>
          {Math.round(width)} × {Math.round(height)}px
        </strong>
        ). Automatically absorbs or yields remaining viewport width while the
        side groups keep their constraints.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Resize the viewport or drag the side dividers — this pane shrinks down
        to its 260px minimum floor.
      </p>
    </div>
  );
}
