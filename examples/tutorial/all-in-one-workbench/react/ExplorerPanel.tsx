import type { RedDokiaViewRenderProps } from 'reddokia/react';

const FILES = [
  { id: 'editor-app', name: 'App.tsx', code: 'export function App() {\n  return <Workbench />;\n}\n' },
  { id: 'file-scene', name: 'Scene.wgsl', code: '@fragment\nfn main() -> @location(0) vec4<f32> {\n  return vec4(0.2, 0.6, 1.0, 1.0);\n}\n' },
  { id: 'file-theme', name: 'Theme.css', code: ':root {\n  --accent: #6366f1;\n}\n' },
  { id: 'file-readme', name: 'README.md', code: '# RedDokia Studio\nDrag any file onto the grid to dock in 5 directions.\n' },
];

export default function ExplorerPanel({ controller }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 12, fontSize: 13 }}>
      <div style={{ opacity: 0.7, fontSize: 11, marginBottom: 8 }}>
        Click to open · Drag to dock (startExternalDrag)
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {FILES.map((file) => (
          <button
            key={file.id}
            type="button"
            data-testid={`explorer-item-${file.id}`}
            style={{
              textAlign: 'left',
              padding: '6px 8px',
              borderRadius: 6,
              cursor: 'grab',
              display: 'flex',
              justifyContent: 'space-between',
            }}
            onClick={() => {
              controller.openView(file.id, {
                templateId: 'editor-app',
                targetGroupId: 'contents',
                title: file.name,
                params: { filename: file.name, code: file.code },
              });
            }}
            onPointerDown={(e) => {
              controller.startExternalDrag(e, {
                viewId: file.id,
                templateId: 'editor-app',
                title: file.name,
                params: { filename: file.name, code: file.code },
              });
            }}
          >
            <span>⋮⋮ {file.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
