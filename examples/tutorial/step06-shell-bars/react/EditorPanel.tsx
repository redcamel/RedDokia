import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Main editor panel ('editor') demonstrating runtime theme & locale switching alongside custom TopBar and StatusBar slots.
 * [KO] 커스텀 TopBar/StatusBar 슬롯과 함께 런타임 테마(`setTheme`) 및 다국어(`setLocale`) 전환을 시연하는 메인 에디터 패널입니다.
 */
export default function EditorPanel({
  width,
  height,
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const nextTheme = layoutState.themeId === 'dark' ? 'light' : 'dark';
  const nextLocale = controller.getLocale() === 'ko' ? 'en' : 'ko';

  return (
    <div style={{ padding: 20 }}>
      <h3>
        ShellApp.tsx ({Math.round(width)} × {Math.round(height)}px)
      </h3>
      <ul>
        <li>
          <code>showTopBar</code> &amp; <code>showStatusBar</code> enable built-in
          workbench bars
        </li>
        <li>
          <code>renderTopBarRight</code> &amp; <code>renderStatusBarRight</code>{' '}
          inject custom host actions and status items
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => controller.setTheme(nextTheme)}>
          Switch to {nextTheme} theme
        </button>
        <button type="button" onClick={() => controller.setLocale(nextLocale)}>
          Locale: {controller.getLocale().toUpperCase()} →{' '}
          {nextLocale.toUpperCase()}
        </button>
      </div>
    </div>
  );
}
