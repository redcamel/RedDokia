import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Minimal tab body showing which context menu pattern this tab uses and the last right-click action executed.
 * [KO] 이 탭에 적용된 컨텍스트 메뉴 패턴(전역/개별, append/replace)과 최근 우클릭 실행 결과를 표시하는 패널입니다.
 */
export default function ContextMenuTabPanel({
  viewId,
  viewSchema,
}: RedDokiaViewRenderProps) {
  const title = viewSchema?.title ?? viewId;
  const menuPattern =
    (viewSchema?.params?.menuPattern as string) ||
    'Global tabContextMenu';
  const lastAction =
    (viewSchema?.params?.lastAction as string) ||
    'Right-click a tab header above to run a custom action';

  return (
    <div style={{ padding: 20 }}>
      <h3>{title}</h3>
      <p>
        Right-click each tab header above to compare{' '}
        <strong>global</strong> vs <strong>per-view</strong> context menus.
      </p>
      <ul>
        <li>
          <strong>Tab ID:</strong> <code>{viewId}</code>
        </li>
        <li>
          <strong>Menu Pattern:</strong> <code>{menuPattern}</code>
        </li>
        <li>
          <strong>Last Context Menu Action:</strong> <code>{lastAction}</code>
        </li>
      </ul>
    </div>
  );
}
