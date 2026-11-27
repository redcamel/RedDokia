/**
 * [EN] Declares `layout.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `layout.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import type { RedDokiaSlotMountHandler } from 'reddokia';

const EmptyContents: RedDokiaSlotMountHandler = (container, controller) => {
  container.innerHTML = `
    <div style="padding: 24px; text-align: center">
      <h3>Contents Stage Stays Open</h3>
      <p>When all tabs in <code>contents</code> are closed, the workspace stays open and renders <code>emptyContents</code>.</p>
      <div style="display: flex; gap: 8px; justify-content: center">
        <button type="button" data-reopen-a>Reopen Document A</button>
        <button type="button" data-reopen-b>Reopen README.md</button>
      </div>
    </div>
  `;

  container.querySelector('[data-reopen-a]')!.addEventListener('click', () => {
    controller.openView('main-doc');
  });
  container.querySelector('[data-reopen-b]')!.addEventListener('click', () => {
    controller.openView('readme-doc');
  });
};

export default EmptyContents;
