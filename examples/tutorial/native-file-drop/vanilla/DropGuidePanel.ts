/**
 * [EN] Sidebar guide summarizing `onExternalNativeDrop` for OS files & HTML5 drag chips.
 * [KO] OS 로컬 파일 및 HTML5 드래그 칩용 `onExternalNativeDrop` 사용법과 생성된 탭 수를 안내합니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const DropGuidePanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Native Drop Guide</h3>
      <p>Drag <strong>Asset_Scene.glb</strong> from the top bar or drop real files from your OS file explorer into any docking zone.</p>
      <p>Dropped tabs: <strong data-count>0</strong></p>
    </div>
  `;

  const countEl = container.querySelector<HTMLElement>('[data-count]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    countEl.textContent = String(
      Object.keys(props.layoutState.runtimeViews ?? {}).length
    );
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default DropGuidePanel;
