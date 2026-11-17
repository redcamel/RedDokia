import type { RedDokiaSlotMountHandler } from 'reddokia';

/**
 * [EN] Custom TopBar left-side mount handler (`topBar.renderLeft`) toggling the left sidebar column.
 * [KO] 상단바 좌측 슬롯(`topBar.renderLeft`)에서 좌측 사이드바를 열고 닫는 DOM 마운트 핸들러입니다.
 */
const TopBarLeft: RedDokiaSlotMountHandler = (slotEl, controller) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'Toggle Sidebar';

  btn.addEventListener('click', () => {
    controller.toggleLeftColumn();
  });

  slotEl.appendChild(btn);
};

export default TopBarLeft;
