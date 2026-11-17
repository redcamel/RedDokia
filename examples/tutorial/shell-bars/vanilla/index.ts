import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the workbench shell with TopBar (`renderTopBarRight` theme switcher) and StatusBar (`renderStatusBarRight` current theme label) directly into `container`.
 * [KO] 상단바 우측(`renderTopBarRight`)에 테마 변경 버튼을, 하단 상태바 우측(`renderStatusBarRight`)에 현재 테마 텍스트를 표시하는 워크벤치 쉘을 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  showTopBar: true,
  showStatusBar: true,
  title: 'RedDokia Studio',
  logoText: 'RD',
  renderTopBarRight: (slotEl, controller) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const syncBtn = (ctrl = controller) => {
      const nextTheme =
        ctrl.getLayoutState().themeId === 'dark' ? 'light' : 'dark';
      btn.textContent = `Switch to ${nextTheme === 'light' ? 'Light' : 'Dark'} Theme`;
    };
    btn.addEventListener('click', () => {
      const nextTheme =
        controller.getLayoutState().themeId === 'dark' ? 'light' : 'dark';
      controller.setTheme(nextTheme);
    });
    syncBtn(controller);
    slotEl.appendChild(btn);
    return {
      update: (ctrl) => syncBtn(ctrl),
    };
  },
  renderStatusBarRight: (slotEl, controller) => {
    const span = document.createElement('span');
    const syncSpan = (ctrl = controller) => {
      span.textContent = `Theme: ${ctrl.getLayoutState().themeId}`;
    };
    syncSpan(controller);
    slotEl.appendChild(span);
    return {
      update: (ctrl) => syncSpan(ctrl),
    };
  },
});
