import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Document panel in `center` that reveals `renderEmptyCenter` when all document tabs are closed.
 * [KO] `center`의 문서 탭을 모두 닫으면 `renderEmptyCenter` 시작 화면을 보여주는 문서 패널입니다.
 */
const DocumentPanel: RedDokiaViewMountHandler = (
  container,
  { viewId, viewSpec, controller }
) => {
  const title = viewSpec?.title ?? viewId;
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>${title}</h3>
      <ul>
        <li>Protected <code>center</code> document stage</li>
        <li>Closing both document tabs keeps <code>center</code> open and renders <code>renderEmptyCenter</code></li>
      </ul>
      <button type="button" data-close>Close This Tab (${title})</button>
    </div>
  `;
  container.querySelector('[data-close]')!.addEventListener('click', () => {
    controller.closeView(viewId);
  });
};

export default DocumentPanel;
