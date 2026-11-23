import { useRef, useState } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';
import { focusLayoutSchema, layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Combines an external `<header>` toolbar (`ref`) with runtime parameterized tab spawning (`openView` + `templateId`).
 * [KO] 외부 `<header>` 툴바(`ref`) 제어와 런타임 동적 파라미터 탭 생성(`openView` + `templateId`)을 함께 시연합니다.
 */
export default function App() {
  const dockRef = useRef<RedDokiaController>(null);
  const [extSeq, setExtSeq] = useState(2);

  const spawnFromToolbar = () => {
    const n = extSeq;
    setExtSeq(n + 1);
    dockRef.current?.openView(`entity-ext-${n}`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: `Entity Detail #${n} (Toolbar)`,
      params: { entityName: `TurretUnit_${n}`, hp: 100 + n * 50 },
    });
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 6,
          padding: '6px 10px',
          borderBottom: '1px solid var(--rd-border)',
          background: 'var(--rd-group-header-bg)',
        }}
      >
        <button type="button" onClick={() => dockRef.current?.toggleMaximizeGroup()}>
          Zen Maximize
        </button>
        <button type="button" onClick={spawnFromToolbar}>
          + Spawn Tab from Toolbar
        </button>
        <button
          type="button"
          style={{ cursor: 'grab' }}
          onPointerDown={(e) => {
            const n = extSeq;
            setExtSeq(n + 1);
            dockRef.current?.startExternalDrag(e, {
              viewId: `entity-drag-${n}`,
              templateId: 'entity-template',
              title: `Dragged Widget #${n}`,
              params: { entityName: `DropUnit_${n}`, hp: 200 + n * 25 },
            });
          }}
        >
          ⋮⋮ Drag Widget to Dock
        </button>
        <div
          draggable
          style={{
            cursor: 'grab',
            padding: '4px 10px',
            borderRadius: 6,
            border: '1px dashed var(--rd-accent)',
            fontSize: 12,
            userSelect: 'none',
          }}
          onDragStart={(e) => {
            e.dataTransfer.setData('text/plain', 'Asset_Scene.glb');
          }}
        >
          📄 Drop File / Asset
        </div>
        <button type="button" onClick={() => dockRef.current?.toggleSidePanel('left')}>
          Toggle Left
        </button>
        <button type="button" onClick={() => dockRef.current?.setLayout(focusLayoutSchema)}>
          Focus Layout
        </button>
        <button type="button" onClick={() => dockRef.current?.resetLayout()}>
          Reset
        </button>
      </header>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          ref={dockRef}
          views={viewsSchema}
          layout={layoutSchema}
          onExternalNativeDrop={({ files, dataTransfer }) => {
            const n = extSeq;
            setExtSeq(n + 1);
            if (files.length > 0) {
              return files.map((file, idx) => ({
                viewId: `native-file-${n}-${idx}`,
                templateId: 'entity-template',
                title: file.name,
                params: { entityName: file.name, hp: Math.max(1, Math.round(file.size / 1024)) },
              }));
            }
            const label = dataTransfer?.getData('text/plain') || `NativeAsset_${n}`;
            return {
              viewId: `native-asset-${n}`,
              templateId: 'entity-template',
              title: `${label} #${n}`,
              params: { entityName: label, hp: 500 },
            };
          }}
        />
      </div>
    </div>
  );
}

