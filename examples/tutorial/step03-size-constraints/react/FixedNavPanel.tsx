import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left sidebar configured with `fixed: true`, `minSize: 170`, and `maxSize: 320`.
 * [KO] `fixed: true`, `minSize: 170`, `maxSize: 320`이 적용된 좌측 고정폭 사이드바입니다.
 */
export default function FixedNavPanel({ width }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Fixed Sidebar ({Math.round(width)}px)</h3>
      <p>
        Configured with <code>fixed: true</code>, <code>minSize: 170</code>, and{' '}
        <code>maxSize: 320</code>. Keeps its pixel width when the browser window resizes.
      </p>
    </div>
  );
}
