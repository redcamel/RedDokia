import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Main editor panel ('chrome-editor') demonstrating runtime theme & locale switching alongside custom shell chrome slots.
 * [KO] 커스텀 TopBar/StatusBar 슬롯과 함께 런타임 테마(`setTheme`) 및 다국어(`setLocale`) 전환을 시연하는 메인 에디터 패널('chrome-editor')입니다.
 */
export default function ChromeEditorPanel({
  width,
  height,
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const nextTheme = layoutState.themeId === 'dark' ? 'light' : 'dark';
  const nextLocale = controller.getLocale() === 'ko' ? 'en' : 'ko';

  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--accent">
            CUSTOM SHELL CHROME SLOTS
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          RedDokia Cloud Studio ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p className="rd-panel-body">
          Inspect the custom{' '}
          <code className="rd-panel-inline-code">logoText=&quot;CS&quot;</code>,
          TopBar right actions, and StatusBar telemetry badge below.
        </p>
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.setTheme(nextTheme)}
        >
          Switch to {nextTheme} theme
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.setLocale(nextLocale)}
        >
          Locale: {controller.getLocale().toUpperCase()} →{' '}
          {nextLocale.toUpperCase()}
        </button>
      </div>
    </div>
  );
}
