var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Secondary Monitor B panel ('monitor-b') included during group popout.
 * [KO] 그룹 단위 팝아웃(\`popoutGroup('rightTopEdgeBar')\`) 시 함께 분리되는 보조 Monitor B 패널입니다.
 */
export default function MonitorBPanel(_props: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Monitor B</h3>
      <ul>
        <li>
          Included when <code>popoutGroup(&apos;rightTopEdgeBar&apos;)</code> launches a
          multi-tab OS popout window
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};