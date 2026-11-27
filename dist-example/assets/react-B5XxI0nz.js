var e=`import { useRef, useState } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';
import { focusLayoutSchema, layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Combines an external \`<header>\` toolbar (\`ref\`) with runtime parameterized tab spawning (\`openView\` + \`templateId\`).
 * [KO] 외부 \`<header>\` 툴바(\`ref\`) 제어와 런타임 동적 파라미터 탭 생성(\`openView\` + \`templateId\`)을 함께 시연합니다.
 */
export default function App() {
  const dockRef = useRef<RedDokiaController>(null);
  const [nextTabIndex, setNextTabIndex] = useState(2);

  const spawnFromToolbar = () => {
    const tabIndex = nextTabIndex;
    setNextTabIndex(tabIndex + 1);
    dockRef.current?.openView(\`entity-ext-\${tabIndex}\`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: \`Entity Detail #\${tabIndex} (Toolbar)\`,
      params: { entityName: \`TurretUnit_\${tabIndex}\`, hp: 100 + tabIndex * 50 },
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
        <button
          type="button"
          onClick={() => dockRef.current?.splitGroup(undefined, 'horizontal')}
        >
          Split Right
        </button>
        <button type="button" onClick={() => dockRef.current?.toggleMaximizeGroup()}>
          Zen Maximize
        </button>
        <button type="button" onClick={spawnFromToolbar}>
          + Spawn Tab from Toolbar
        </button>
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
        <RedDokia ref={dockRef} views={viewsSchema} layout={layoutSchema} />
      </div>
    </div>
  );
}
`;export{e as default};