import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Main editor panel ('editor') demonstrating declarative `topBar` (`title`, `logoText`, `renderRight`) and `statusBar` (`renderRight`) in `layoutSchema`.
 * [KO] `layoutSchema`에 선언된 `topBar`(`title`, `logoText`, `renderRight`) 및 `statusBar`(`renderRight`) 설정을 설명하는 메인 에디터 패널입니다.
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
          <code>{`topBar: { title: 'RedDokia Studio', logoText: 'RD', renderLeft: TopBarLeft, renderRight: TopBarRight }`}</code>
        </li>
        <li>
          <code>{`statusBar: { renderRight: StatusBarRight }`}</code> (active
          theme: <code>Theme: {layoutState.themeId}</code>)
        </li>
      </ul>
    </div>
  );
}
