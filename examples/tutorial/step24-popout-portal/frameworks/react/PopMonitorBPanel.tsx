import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Secondary Monitor B panel ('pop-monitor-b') included during group popout.
 * [KO] 그룹 단위 팝아웃 시 함께 분리되는 보조 Monitor B 패널('pop-monitor-b')입니다.
 */
export default function PopMonitorBPanel(_props: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">
        Monitor B · Secondary Feed
      </strong>
      <div className="rd-panel-body">
        Included when{' '}
        <code className="rd-panel-inline-code">
          popoutGroup(&apos;pop-side-group&apos;)
        </code>{' '}
        launches a multi-tab OS popout window.
      </div>
    </div>
  );
}
