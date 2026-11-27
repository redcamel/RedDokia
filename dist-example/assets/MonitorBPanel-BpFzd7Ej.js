var e=`import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Pure DOM secondary Monitor B panel included during group popout.
 * [KO] 그룹 단위 팝아웃 시 함께 분리되는 보조 순수 DOM Monitor B 패널입니다.
 */
const MonitorBPanel: RedDokiaViewMountHandler = container => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Monitor B</h3>
      <ul>
        <li>Included when <code>popoutGroup('rightTopEdgeBar')</code> launches a multi-tab OS popout window</li>
      </ul>
    </div>
  \`;
};

export default MonitorBPanel;
`;export{e as default};