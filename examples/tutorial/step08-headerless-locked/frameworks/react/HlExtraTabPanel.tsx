import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Draggable test tab panel ('hl-extra-tab') used to verify drop-zone rejection on locked groups.
 * [KO] 잠금 그룹(`locked: true`)의 드롭 거부 동작을 테스트하기 위한 드래그 테스트용 탭 패널('hl-extra-tab')입니다.
 */
export default function HlExtraTabPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--accent">
            DRAG TEST TAB
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          Draggable Test View
        </h4>
        <p className="rd-panel-body">
          Drag this tab header over the right Kiosk group ({Math.round(width)} ×{' '}
          {Math.round(height)}px) to test lock protection.
        </p>
      </div>
    </div>
  );
}
