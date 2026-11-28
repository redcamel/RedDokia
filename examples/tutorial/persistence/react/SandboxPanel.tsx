import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Sandbox panel for rearranging tabs or resizing splitters to test `storageKey` auto-save and JSON snapshot restore.
 * [KO] 탭 이동이나 경계선 리사이즈 후 `storageKey` 자동 저장과 JSON 스냅샷 복원을 테스트하는 샌드박스 패널입니다.
 */
export default function SandboxPanel({
  viewId,
  viewSchema,
  groupId,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3 style={{ marginTop: 0 }}>
        {viewSchema?.title ?? viewId} (<code>{groupId}</code>)
      </h3>
      <p style={{ margin: 0, opacity: 0.85, lineHeight: 1.6 }}>
        Drag this tab to split or reorder, resize dividers, then test{' '}
        <strong>Export JSON</strong>, <strong>Reset Layout</strong>, and{' '}
        <strong>Import JSON</strong> in Persistence Studio.
      </p>
    </div>
  );
}
