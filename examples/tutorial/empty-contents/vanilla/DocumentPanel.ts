/**
 * [EN] Declares `contents.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `contents.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const DocumentPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px" data-title></h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        Close all tabs in this <code>contents</code> group to trigger the custom <code>contents.emptyContents</code> welcome screen instead of collapsing the stage.
      </p>
      <div style="margin-bottom: 10px">
        <button type="button" data-close-all>Close All Tabs</button>
      </div>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Click Close All Tabs (or close each tab with ×) to see <code>emptyContents</code> appear, then reopen any document from it.
      </p>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const closeBtn = container.querySelector<HTMLButtonElement>('[data-close-all]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
  };

  syncDom(initialProps);

  closeBtn.addEventListener('click', () => {
    currentProps.controller.closeAllViews();
  });

  return { update: syncDom };
};

export default DocumentPanel;
