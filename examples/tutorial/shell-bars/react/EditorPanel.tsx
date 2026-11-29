import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Main editor panel ('editor') demonstrating declarative `topBar` (`logoText`, `title`, `menus`, `right`) and `statusBar` (`right`) slots.
 * [KO] `topBar`(`logoText`, `title`, `menus`, `right`) 및 `statusBar`(`right`) 슬롯 구성을 설명하는 메인 에디터 패널입니다.
 */
export default function EditorPanel({ layoutState }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Editor</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        This shell configures <code>topBar</code> (<code>logoText</code>,{' '}
        <code>title</code>, <code>menus</code>, <code>right</code>) and{' '}
        <code>statusBar.right</code>, which reflects the active theme live (
        <code>Theme: {layoutState.themeId}</code>).
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Try opening File / Edit / View in <code>topBar.menus</code>, or click
        the theme toggle button in <code>topBar.right</code> and watch{' '}
        <code>statusBar.right</code> update live.
      </p>
    </div>
  );
}
