import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Main editor panel ('editor') demonstrating declarative `topBar` (`title`, `logoText`, `right`) and `statusBar` (`right`) in `layoutSchema`.
 * [KO] `layoutSchema`에 선언된 `topBar`(`title`, `logoText`, `right`) 및 `statusBar`(`right`) 설정을 설명하는 메인 에디터 패널입니다.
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
          <code>{`topBar: { logoText: 'RD', title: 'RedDokia Studio', menus: topBarMenus, right: TopBarRight }`}</code>
        </li>
        <li>
          <code>{`statusBar: { right: StatusBarRight }`}</code> (active
          theme: <code>Theme: {layoutState.themeId}</code>)
        </li>
      </ul>
    </div>
  );
}
