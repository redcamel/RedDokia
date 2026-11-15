import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left workspace sidebar panel ('workspace') synchronized with the TopBar View menu and EdgeBar rail.
 * [KO] 상단 TopBar View 메뉴, 좌측 EdgeBar 레일, 하단 StatusBar 카운터와 연동되는 사이드바 패널입니다.
 */
export default function WorkspacePanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Workspace</h3>
      <ul>
        <li>
          Size: {Math.round(width)} × {Math.round(height)}px
        </li>
        <li>Synced with TopBar View menu, EdgeBar rail, and StatusBar</li>
      </ul>
      <button type="button" onClick={() => controller.toggleLeftColumn()}>
        Hide Sidebar
      </button>
    </div>
  );
}
