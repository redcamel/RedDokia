import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM sandbox panel for testing `storageKey` auto-save and JSON snapshot restore.
 * [KO] 탭 이동이나 경계선 리사이즈 후 `storageKey` 자동 저장과 JSON 스냅샷 복원을 테스트하는 순수 DOM 샌드박스 패널입니다.
 */
const SandboxPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 data-title style="margin: 0 0 8px"></h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Rearrange tabs or resize splitters here — every layout change is automatically persisted to <code>localStorage</code> under <code>storageKey</code>.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try dragging this tab to split or reorder, then test
        <strong>Export JSON</strong>, <strong>Reset Layout</strong>, and
        <strong>Import JSON</strong> in Persistence Studio.
      </p>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default SandboxPanel;
