import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left sidebar configured with `fixed: true`, `minSize: 170`, and `maxSize: 320`.
 * [KO] `fixed: true`, `minSize: 170`, `maxSize: 320`이 적용된 좌측 고정폭 사이드바입니다.
 */
export default function FixedSidebarPanel({ width }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Fixed Sidebar ({Math.round(width)}px)</h3>
      <ul>
        <li>
          <code>fixed: true</code> — Keeps pixel width on window resize
        </li>
        <li>
          <code>minSize: 170</code> · <code>maxSize: 320</code>
        </li>
      </ul>
    </div>
  );
}
