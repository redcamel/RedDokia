var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Minimal tab body displaying live tab metadata updated exclusively via right-click custom context menu actions.
 * [KO] 탭 우클릭 커스텀 컨텍스트 메뉴 액션으로 변경된 탭 메타데이터와 최근 실행 결과를 표시하는 패널입니다.
 */
export default function ServiceTabPanel({
  viewId,
  viewSpec,
}: RedDokiaViewRenderProps) {
  const title = viewSpec?.title ?? viewId;
  const isVerified = title.startsWith('[VERIFIED] ');
  const lastAction =
    (viewSpec?.params?.lastAction as string) ||
    'Right-click a tab header above to run a custom action';

  return (
    <div style={{ padding: 20 }}>
      <h3>{title}</h3>
      <p>
        Right-click any tab header above to open the extended context menu built
        with <code>getTabContextMenuItems</code>.
      </p>
      <ul>
        <li>
          <strong>Tab ID:</strong> <code>{viewId}</code>
        </li>
        <li>
          <strong>Verified Tag:</strong> <code>{isVerified ? 'ON' : 'OFF'}</code>
        </li>
        <li>
          <strong>Last Context Menu Action:</strong> <code>{lastAction}</code>
        </li>
      </ul>
      <p style={{ marginTop: 12, opacity: 0.8 }}>
        Custom items at the bottom of the right-click menu:{' '}
        <strong>Toggle [VERIFIED] Tag</strong> ·{' '}
        <strong>Highlight Tab Icon</strong> ·{' '}
        <strong>Reset Tab Metadata</strong> (disabled when unmodified).
      </p>
    </div>
  );
}
`;export{e as default};