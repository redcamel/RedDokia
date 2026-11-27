var e=`import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Spawner sidebar panel demonstrating fixed-ID open/focus and parameterized dynamic tabs via \`controller.openView()\`.
 * [KO] 고정 ID 탭 재포커스/열기와 파라미터화된 동적 탭 생성(\`controller.openView()\`)을 시연하는 스포너 패널입니다.
 */
export default function SpawnerPanel({
  controller,
  layoutState,
}: RedDokiaViewRenderProps) {
  const [nextEntityIndex, setNextEntityIndex] = useState(2);
  const runtimeCount = Object.keys(layoutState.runtimeViews ?? {}).length;

  const openOrFocusDragon = () => {
    controller.openView('entity-dragon', {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: 'Dragon Boss',
      badge: 'BOSS',
      params: { entityName: 'DragonBoss', hp: 950 },
    });
  };

  const spawnCustomEntity = () => {
    const entityIndex = nextEntityIndex;
    setNextEntityIndex(entityIndex + 1);
    controller.openView(\`entity-custom-\${entityIndex}\`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: \`Entity Detail #\${entityIndex}\`,
      params: {
        entityName: \`ScoutDrone_\${entityIndex}\`,
        hp: 80 + entityIndex * 25,
      },
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Spawner</h3>
      <ul>
        <li>
          Fixed ID: click <code>Dragon Boss</code> again to focus the existing tab
          instead of duplicating it
        </li>
        <li>
          Dynamic clone: spawn unique views from <code>entity-template</code> with
          custom <code>params</code>
        </li>
        <li>
          Active runtime views: <strong>{runtimeCount}</strong>
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.openView('entity-template', { targetGroupId: 'contents' })}
        >
          Open / Focus PlayerRig
        </button>
        <button type="button" onClick={openOrFocusDragon}>
          Open / Focus Dragon Boss
        </button>
        <button type="button" onClick={spawnCustomEntity}>
          + Spawn Entity Tab
        </button>
        <button
          type="button"
          onClick={() => controller.toggleMaximizeGroup('contents')}
        >
          Maximize Contents
        </button>
      </div>
    </div>
  );
}
`;export{e as default};