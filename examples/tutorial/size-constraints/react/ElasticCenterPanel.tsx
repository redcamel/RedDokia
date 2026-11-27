import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] Center group configured with `minSize: 260` that absorbs remaining viewport width. Uses `width` and `height` props to display live solved pixel dimensions.
 * [KO] 남은 뷰포트 폭을 유동적으로 흡수하는 중앙 그룹(`minSize: 260`)입니다. `width`와 `height` props로 실시간 계산된 픽셀 크기를 표시합니다.
 */
export default function ElasticCenterPanel({ width, height }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Elastic Center Stage</h3>
      <ul>
        <li>
          Current size:{' '}
          <strong>
            {Math.round(width)} × {Math.round(height)}px
          </strong>
        </li>
        <li>Flexible center pane (minSize: 260px) — absorbs remaining width as viewport resizes</li>
      </ul>
    </div>
  );
}
