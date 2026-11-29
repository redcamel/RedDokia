/**
 * [EN] Declares `contents.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `contents.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import type { RedDokiaSlotMountHandler } from 'reddokia';

const EmptyContents: RedDokiaSlotMountHandler = (container, controller) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65; text-align: center">
      <h3 style="margin: 0 0 8px">Contents Stage Stays Open</h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        When all tabs in <code>contents</code> are closed, the workspace keeps the stage open and renders <code>contents.emptyContents</code>.
      </p>
      <div style="display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 10px">
        <button type="button" data-reopen-a>Reopen Document A</button>
        <button type="button" data-reopen-b>Reopen README.md</button>
      </div>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Reopen a document using either button above via <code>controller.openView()</code>.
      </p>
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
