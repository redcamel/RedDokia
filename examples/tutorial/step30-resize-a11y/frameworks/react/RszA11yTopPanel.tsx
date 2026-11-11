import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] WAI-ARIA Sash Guide panel ('rsz-a11y-top') explaining keyboard separator navigation.
 * [KO] 키보드를 이용한 WAI-ARIA 분할선(`role="separator"`) 조작법을 안내하는 패널('rsz-a11y-top')입니다.
 */
export default function RszA11yTopPanel(_props: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">
        WAI-ARIA Keyboard Sash Navigation
      </strong>
      <div className="rd-panel-body">
        • Press <code className="rd-panel-inline-code">Tab</code> to focus a{' '}
        <code className="rd-panel-inline-code">role=&quot;separator&quot;</code>{' '}
        Sash.
        <br />• Press <code className="rd-panel-inline-code">
          ArrowLeft
        </code> / <code className="rd-panel-inline-code">ArrowRight</code> or{' '}
        <code className="rd-panel-inline-code">ArrowUp</code> /{' '}
        <code className="rd-panel-inline-code">ArrowDown</code> to resize.
        <br />• Press <code className="rd-panel-inline-code">Enter</code> (or
        double-click Sash) to equalize split siblings!
      </div>
    </div>
  );
}
