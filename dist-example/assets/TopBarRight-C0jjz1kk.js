var e=`import type { RedDokiaSlotMountHandler } from 'reddokia';

/**
 * [EN] Custom TopBar right-side mount handler (\`topBar.renderRight\`) toggling between dark and light themes.
 * [KO] 상단바 우측 슬롯(\`topBar.renderRight\`)에서 다크/라이트 테마를 전환하는 DOM 마운트 핸들러입니다.
 */
const TopBarRight: RedDokiaSlotMountHandler = (slotEl, controller) => {
  const btn = document.createElement('button');
  btn.type = 'button';

  const syncBtn = (ctrl = controller) => {
    const nextTheme =
      ctrl.getLayoutState().themeId === 'dark' ? 'light' : 'dark';
    btn.textContent = \`Switch to \${nextTheme === 'light' ? 'Light' : 'Dark'} Theme\`;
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
};

export default TopBarRight;
`;export{e as default};