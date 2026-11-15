import type { RedDokiaViewRenderProps } from 'reddokia';

const FILES = [
  { id: 'file-a', name: 'CameraRig.ts' },
  { id: 'file-b', name: 'PostProcess.wgsl' },
  { id: 'file-c', name: 'PhysicsWorld.ts' },
];

/**
 * [EN] File explorer panel ('file-tree'): single-click opens in preview mode; double-click promotes to permanent.
 * [KO] 파일 탐색기 패널('file-tree'): 단일 클릭 시 프리뷰 슬롯을 교체해 열고, 더블 클릭 시 영구 탭으로 승격합니다.
 */
export default function FileTreePanel({
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Explorer</h3>
      <ul>
        <li>
          <strong>1-Click</strong>: Open as italic preview (<code>preview: true</code>)
        </li>
        <li>
          <strong>2-Click</strong>: Keep open permanently
        </li>
      </ul>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {FILES.map((file) => (
          <button
            key={file.id}
            type="button"
            style={{ textAlign: 'left' }}
            // [EN] Single-click reuses the transient italic preview tab slot in 'center'
            // [KO] 단일 클릭 시 'center'의 이탤릭체 임시 프리뷰 탭 슬롯을 교체하여 열기
            onClick={() =>
              controller.openView(file.id, {
                targetGroupId: 'center',
                preview: true,
              })
            }
            // [EN] Double-click promotes the preview tab to a permanent tab
            // [KO] 더블 클릭 시 해당 뷰를 영구 탭으로 즉시 승격
            onDoubleClick={() => {
              controller.openView(file.id, {
                targetGroupId: 'center',
                preview: false,
              });
              controller.promotePreviewView(file.id);
            }}
          >
            {file.name}
          </button>
        ))}
      </div>
    </div>
  );
}
