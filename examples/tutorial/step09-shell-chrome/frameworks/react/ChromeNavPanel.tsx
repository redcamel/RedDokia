import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const SIDEBAR_BODY_STYLE = {
  margin: 0,
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 10,
} as const;

/**
 * [EN] Left workspace sidebar panel ('chrome-nav') synchronized with TopBar View menu and EdgeBar stripe.
 * [KO] 상단 TopBar View 메뉴, 좌측 EdgeBar 레일, 하단 StatusBar 카운터와 연동되는 사이드바 패널('chrome-nav')입니다.
 */
export default function ChromeNavPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            SIDEBAR · {Math.round(width)} × {Math.round(height)}px
          </span>
        </div>
        <p style={SIDEBAR_BODY_STYLE}>
          Connected to TopBar View menu, EdgeBar stripe, and StatusBar counters.
        </p>
      </div>
      <div>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleLeftColumn()}
        >
          Hide Sidebar
        </button>
      </div>
    </div>
  );
}
