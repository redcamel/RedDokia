import type { RedDokiaEmptyContentsMountHandler } from 'reddokia';

/**
 * [EN] Pure DOM empty-state mount handler rendered inside `contents` when all closable tabs are closed.
 * [KO] `contents` 영역의 닫을 수 있는 탭이 모두 닫혔을 때 표시되는 순수 DOM 빈 화면 마운트 핸들러입니다.
 */
const EmptyContents: RedDokiaEmptyContentsMountHandler = (
  container,
  controller
) => {
  container.innerHTML = `
    <div style="padding: 24px; text-align: center">
      <h3>Contents Stage Stays Open</h3>
      <p>
        When all closable tabs in <code>contents</code> are closed, the
        workspace stays open and renders <code>renderEmptyContents</code>.
      </p>
      <button type="button" data-reopen>Reopen Document A</button>
    </div>
  `;

  container.querySelector('[data-reopen]')!.addEventListener('click', () => {
    controller.openView('main-doc');
  });
};

export default EmptyContents;
