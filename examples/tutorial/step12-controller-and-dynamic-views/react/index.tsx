import { useRef, useState } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';
import { step12LayoutSchema } from '../layoutSchema';
import { step12ViewsSchema } from './viewsSchema';

/**
 * [EN] Combines an external `<header>` toolbar (`ref`) with runtime parameterized tab spawning (`openView` + `templateId`).
 * [KO] 외부 `<header>` 툴바(`ref`) 제어와 런타임 동적 파라미터 탭 생성(`openView` + `templateId`)을 함께 시연합니다.
 */
export function Step12ControllerAndDynamicViewsExample() {
  const dockRef = useRef<RedDokiaController>(null);
  const [extSeq, setExtSeq] = useState(2);

  const spawnFromToolbar = () => {
    const n = extSeq;
    setExtSeq(n + 1);
    dockRef.current?.openView(`entity-ext-${n}`, {
      templateId: 'entity-template',
      targetGroupId: 'center',
      title: `Entity #${n} (Toolbar)`,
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
        <button type="button" className="rd-panel-btn" onClick={() => dockRef.current?.focusAdjacentGroup('left')}>
          ← Focus Left
        </button>
        <button type="button" className="rd-panel-btn" onClick={() => dockRef.current?.focusAdjacentGroup('right')}>
          Focus Right →
        </button>
        <button type="button" className="rd-panel-btn" onClick={() => dockRef.current?.splitActiveGroup('horizontal')}>
          Split Right
        </button>
        <button type="button" className="rd-panel-btn" onClick={() => dockRef.current?.moveActiveViewToAdjacentGroup('right')}>
          Move Tab ⇥
        </button>
        <button type="button" className="rd-panel-btn" onClick={() => dockRef.current?.toggleMaximizeGroup()}>
          Zen Maximize
        </button>
        <button type="button" className="rd-panel-btn rd-panel-btn--primary" onClick={spawnFromToolbar}>
          + Spawn Tab from Toolbar
        </button>
        <button type="button" className="rd-panel-btn" onClick={() => dockRef.current?.resetLayout()}>
          Reset
        </button>
      </header>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          ref={dockRef}
          views={step12ViewsSchema}
          layout={step12LayoutSchema}
        />
      </div>
    </div>
  );
}

export default Step12ControllerAndDynamicViewsExample;
