import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Control deck panel ('control') demonstrating OS window popout and dock-back APIs (`popoutView`, `popoutGroup`, `dockBackPopoutView`).
 * [KO] OS 브라우저 창 팝아웃(`popoutView`, `popoutGroup`) 및 본체 재도킹(`dockBackPopoutView`) API를 시연하는 컨트롤 패널입니다.
 */
export default function PopControlPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const popoutIds = controller.getPopoutViewIds();

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 14 · Multi-Monitor Popout Window
      </div>
      <div className="rd-panel-body">
        Detach tabs or groups into native OS browser windows via{' '}
        <code className="rd-panel-inline-code">window.open</code> while preserving component state:
      </div>
      <button
        type="button"
        className="rd-panel-btn rd-panel-btn--primary"
        onClick={() =>
          controller.popoutView('monitor-a', { width: 540, height: 380 })
        }
      >
        popoutView(&apos;monitor-a&apos;, &#123; width: 540, height: 380 &#125;)
      </button>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() =>
          controller.popoutGroup('right', { width: 620, height: 420 })
        }
      >
        popoutGroup(&apos;right&apos;, &#123; width: 620, height: 420 &#125;)
      </button>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() => controller.dockBackPopoutView('monitor-a')}
      >
        dockBackPopoutView(&apos;monitor-a&apos;)
      </button>
      <div className="rd-panel-mono-card">
        Popped-out views: [
        {popoutIds.length > 0 ? popoutIds.join(', ') : 'none'}]
      </div>
    </div>
  );
}
