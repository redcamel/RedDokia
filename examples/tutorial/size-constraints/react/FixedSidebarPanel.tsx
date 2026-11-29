import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] First group configured with `fixed: true`, `size: 220`, `minSize: 170`, `maxSize: 320`. Uses `width` and `height` props to display live solved pixel dimensions.
 * [KO] `fixed: true`, `size: 220`, `minSize: 170`, `maxSize: 320`이 적용된 고정 폭 그룹입니다. `width`와 `height` props로 실시간 계산된 픽셀 크기를 표시합니다.
 */
export default function FixedSidebarPanel({ width, height }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Fixed Width Group</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Configured with <code>fixed: true</code>, <code>size: 220</code>,{' '}
        <code>minSize: 170</code>, and <code>maxSize: 320</code> (live:{' '}
        <strong>
          {Math.round(width)} × {Math.round(height)}px
        </strong>
        ). Holds its pixel width instead of scaling proportionally when the
        container resizes.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Switch the Viewport Simulator above (100% · 840px · 620px) to verify
        this sidebar stays locked at 220px, or drag its divider between 170px
        and 320px.
      </p>
    </div>
  );
}
