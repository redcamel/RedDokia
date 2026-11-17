import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the workbench shell with TopBar (`renderTopBarRight` theme switcher) and StatusBar (`renderStatusBarRight` current theme label) in React.
 * [KO] React 환경에서 상단바 우측(`renderTopBarRight`)에 테마 변경 버튼을, 하단 상태바 우측(`renderStatusBarRight`)에 현재 테마 텍스트를 표시합니다.
 */
export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      showTopBar={true}
      showStatusBar={true}
      title="RedDokia Studio"
      logoText="RD"
      renderTopBarRight={({ controller }) => {
        const currentTheme = controller.getLayoutState().themeId;
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        return (
          <button
            type="button"
            onClick={() => controller.setTheme(nextTheme)}
          >
            Switch to {nextTheme === 'light' ? 'Light' : 'Dark'} Theme
          </button>
        );
      }}
      renderStatusBarRight={({ controller }) => (
        <span>Theme: {controller.getLayoutState().themeId}</span>
      )}
    />
  );
}
