import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Live Token Inspector panel ('token-inspector') displaying active `themeId` and `locale` state.
 * [KO] 현재 활성화된 `themeId`와 `locale` 상태를 실시간으로 표시하는 인스펙터 패널('token-inspector')입니다.
 */
export default function TokenInspectorPanel({
  controller,
  layoutState,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Active Runtime State</strong>
      <div className="rd-panel-mono-card">
        themeId: <strong>{layoutState.themeId}</strong>
        <br />
        locale: <strong>{controller.getLocale()}</strong>
      </div>
      <div className="rd-panel-body">
        Right-click any tab header, inspect the TopBar / StatusBar, or press{' '}
        <code className="rd-panel-inline-code">Ctrl+K</code> to verify instant
        localized UI strings and zero-JS-reflow CSS variable theming.
      </div>
    </div>
  );
}
