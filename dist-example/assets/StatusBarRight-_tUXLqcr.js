var e=`import type { RedDokiaSlotMountHandler } from 'reddokia';

/**
 * [EN] Custom StatusBar right-side mount handler (\`statusBar.renderRight\`) displaying the active theme ID.
 * [KO] 하단 상태바 우측 슬롯(\`statusBar.renderRight\`)에 현재 활성 테마를 표시하는 DOM 마운트 핸들러입니다.
 */
const StatusBarRight: RedDokiaSlotMountHandler = (
  slotEl,
  controller
) => {
  const span = document.createElement('span');

  const syncSpan = (ctrl = controller) => {
    span.textContent = \`Theme: \${ctrl.getLayoutState().themeId}\`;
  };

  syncSpan(controller);
  slotEl.appendChild(span);

  return {
    update: (ctrl) => syncSpan(ctrl),
  };
};

export default StatusBarRight;
`;export{e as default};