import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Interactive group options controller panel ('hl-control-view') toggling `showHeader` and `locked` on 'hl-kiosk-group' at runtime.
 * [KO] 런타임에 `setGroupOptions`로 우측 키오스크 그룹('hl-kiosk-group')의 `showHeader` 및 `locked` 상태를 제어하는 패널('hl-control-view')입니다.
 */
export default function HlControlPanel({
  geometry,
  controller,
}: RedDokiaViewRenderProps) {
  const kioskNode = geometry.groupRects['hl-kiosk-group']?.node;
  const showHeader = kioskNode?.showHeader !== false;
  const locked = Boolean(kioskNode?.locked);

  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            HEADERLESS &amp; LOCKED CHROME
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          Runtime Group Guard Controls
        </h4>
        <p className="rd-panel-body">
          Try dragging{' '}
          <code className="rd-panel-inline-code">DraggableTab.tsx</code> onto
          the right pane — while{' '}
          <code className="rd-panel-inline-code">locked: true</code>, drop zones
          are rejected.
        </p>
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--mono"
          onClick={() =>
            controller.setGroupOptions('hl-kiosk-group', {
              showHeader: !showHeader,
            })
          }
        >
          showHeader: {String(showHeader)}
        </button>
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--mono"
          onClick={() =>
            controller.setGroupOptions('hl-kiosk-group', { locked: !locked })
          }
        >
          locked: {String(locked)}
        </button>
      </div>
    </div>
  );
}
