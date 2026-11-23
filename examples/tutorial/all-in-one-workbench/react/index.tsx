import { useRef, useState } from 'react';
import {
  RedDokia,
  RedDokiaIcons,
  type RedDokiaController,
  type RedDokiaViewSchema,
} from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export default function App() {
  const dockRef = useRef<RedDokiaController>(null);
  const [pendingClose, setPendingClose] = useState<{
    viewId: string;
    title: string;
    resolve: (allow: boolean) => void;
  } | null>(null);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <RedDokia
        ref={dockRef}
        views={viewsSchema}
        layout={layoutSchema}
        storageKey="reddokia-studio-demo-v1"
        renderGroupActions={({ groupId, controller }) => (
          <button
            type="button"
            className="rd-group-action-btn"
            title="New Tab"
            onClick={() => {
              const id = `note-${Date.now() % 10000}`;
              controller.openView(id, {
                templateId: 'editor-app',
                targetGroupId: groupId,
                title: `${id}.ts`,
                params: { filename: `${id}.ts`, code: '// Quick note\n' },
              });
            }}
          >
            +
          </button>
        )}
        getTabContextMenuItems={({ viewId, viewSpec, controller }) => [
          {
            id: 'duplicate-tab',
            label: 'Duplicate Tab',
            icon: RedDokiaIcons.Layers,
            dividerBefore: true,
            action: () => {
              const copyId = `${viewId}-copy-${Date.now() % 1000}`;
              controller.openView(copyId, {
                templateId: 'editor-app',
                title: `${viewSpec?.title || viewId} (Copy)`,
                params: viewSpec?.params,
              });
            },
          },
        ]}
        onBeforeCloseView={(viewId: string, spec?: RedDokiaViewSchema) => {
          if (!spec?.dirty) return true;
          return new Promise<boolean>((resolve) => {
            setPendingClose({ viewId, title: spec.title || viewId, resolve });
          });
        }}
        onExternalNativeDrop={({ files, dataTransfer }) => {
          const n = Date.now() % 10000;
          if (files.length > 0) {
            return files.map((file, idx) => ({
              viewId: `drop-file-${n}-${idx}`,
              templateId: 'editor-app',
              title: file.name,
              params: {
                filename: file.name,
                code: `// Dropped OS file: ${file.name} (${file.size} bytes)\n`,
              },
            }));
          }
          const text = dataTransfer?.getData('text/plain') || `Asset_${n}.txt`;
          return {
            viewId: `drop-asset-${n}`,
            templateId: 'editor-app',
            title: text,
            params: { filename: text, code: `// Dropped payload: ${text}\n` },
          };
        }}
      />

      {pendingClose && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 400,
          }}
        >
          <div
            style={{
              background: '#181c24',
              border: '1px solid #333b4d',
              borderRadius: 10,
              padding: 18,
              width: 340,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <strong>Unsaved changes in "{pendingClose.title}"</strong>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button
                type="button"
                onClick={() => {
                  pendingClose.resolve(false);
                  setPendingClose(null);
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  pendingClose.resolve(true);
                  setPendingClose(null);
                }}
              >
                Discard &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
