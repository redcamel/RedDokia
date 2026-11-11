import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

const PARAMS_PRE_CSS =
  'padding:14px 16px;border-radius:10px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);font-family:var(--rd-font-mono);font-size:13px;line-height:1.65;font-variant-numeric:tabular-nums;margin:0;overflow:auto;';

/**
 * [EN] Pure DOM panel mount handler for the parameterized template view (`dyn-template`).
 * [KO] 파라미터화된 동적 템플릿 뷰(`dyn-template`)를 위한 순수 DOM 마운트 핸들러입니다.
 */
const DynTemplatePanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <div class="rd-panel-row">
          <strong class="rd-panel-subheading" data-title></strong>
          <span class="rd-panel-badge" data-id></span>
        </div>
        <button type="button" class="rd-panel-btn" data-dirty></button>
      </div>
      <pre style="${PARAMS_PRE_CSS}" data-params></pre>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const idEl = container.querySelector<HTMLElement>('[data-id]')!;
  const dirtyBtn = container.querySelector<HTMLButtonElement>('[data-dirty]')!;
  const paramsEl = container.querySelector<HTMLElement>('[data-params]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    idEl.textContent = props.viewId;
    dirtyBtn.textContent = `Toggle Dirty (${props.viewSpec?.dirty ? 'ON' : 'OFF'})`;
    paramsEl.textContent = JSON.stringify(props.params ?? {}, null, 2);
  };

  syncDom(initialProps);

  // [EN] Toggle dirty indicator on this tab instance
  // [KO] 현재 탭 인스턴스의 미저장(dirty) 상태 토글
  dirtyBtn.addEventListener('click', () => {
    currentProps.controller.setViewDirty(
      currentProps.viewId,
      !currentProps.viewSpec?.dirty
    );
  });

  return {
    update: syncDom,
  };
};

export default DynTemplatePanel;
