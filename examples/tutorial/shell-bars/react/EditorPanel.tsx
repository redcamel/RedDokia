import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Main editor panel ('editor') demonstrating custom TopBar (`renderTopBarRight` theme switcher) and StatusBar (`renderStatusBarRight` current theme label) slots.
 * [KO] 커스텀 TopBar(`renderTopBarRight` 테마 전환 버튼) 및 StatusBar(`renderStatusBarRight` 현재 테마 표시) 슬롯을 설명하는 메인 에디터 패널입니다.
 */
export default function EditorPanel({
  width,
  height,
  layoutState,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>
        Editor ({Math.round(width)} × {Math.round(height)}px)
      </h3>
      <ul>
        <li>
          <code>showTopBar</code> &amp; <code>showStatusBar</code> enable the
          top workbench bar (<code>logoText</code>, <code>title</code>) and
          bottom status bar
        </li>
        <li>
          <code>renderTopBarRight</code> renders a theme toggle button in the
          top-right slot
        </li>
        <li>
          <code>renderStatusBarRight</code> displays the current active theme (
          <code>Theme: {layoutState.themeId}</code>) in the bottom-right slot
        </li>
      </ul>
    </div>
  );
}
