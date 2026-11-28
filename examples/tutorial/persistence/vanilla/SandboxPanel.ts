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
    <div style="padding: 20px">
      <h3 style="margin-top: 0"><span data-title></span> (<code data-group></code>)</h3>
      <p style="margin: 0; opacity: 0.85; line-height: 1.6">
        Drag this tab to split or reorder, resize dividers, then test
        <strong>Export JSON</strong>, <strong>Reset Layout</strong>, and
        <strong>Import JSON</strong> in Persistence Studio.
      </p>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const groupEl = container.querySelector<HTMLElement>('[data-group]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    groupEl.textContent = props.groupId ?? '';
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default SandboxPanel;
