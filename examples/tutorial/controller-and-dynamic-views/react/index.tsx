import { useRef, useState } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Controls RedDokia from an external `<header>` toolbar (`ref`) and spawns parameterized dynamic tabs (`openView` + `templateId`).
 * [KO] 외부 `<header>` 툴바(`ref`)로 RedDokia를 제어하고 런타임 동적 파라미터 탭(`openView` + `templateId`)을 생성합니다.
 */
export default function App() {
  const dockRef = useRef<RedDokiaController>(null);
  const [nextTabIndex, setNextTabIndex] = useState(2);

  // [EN] Spawn a new tab from outside RedDokia using the shared `entity-template`
  // [KO] RedDokia 바깥 툴바에서 공용 `entity-template`으로 새 파라미터 탭을 생성합니다.
  const spawnFromToolbar = () => {
    const tabIndex = nextTabIndex;
    setNextTabIndex(tabIndex + 1);
    dockRef.current?.openView(`entity-ext-${tabIndex}`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: `Entity Detail #${tabIndex}`,
      params: { entityName: `TurretUnit_${tabIndex}`, hp: 100 + tabIndex * 50 },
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
        <button type="button" onClick={spawnFromToolbar}>
          + Spawn Tab
        </button>
        <button type="button" onClick={() => dockRef.current?.toggleEdgeBar('left')}>
          Toggle Sidebar
        </button>
        <button type="button" onClick={() => dockRef.current?.resetLayout()}>
          Reset
        </button>
      </header>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia ref={dockRef} views={viewsSchema} layout={layoutSchema} />
      </div>
    </div>
  );
}
