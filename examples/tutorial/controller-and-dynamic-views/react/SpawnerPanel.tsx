import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Spawner sidebar panel that opens parameterized tabs via `controller.openView(id, { templateId, params })` and controls group focus/maximize.
 * [KO] `controller.openView(id, { templateId, params })`로 파라미터화된 동적 탭을 열고 그룹 포커스/최대화를 제어하는 스포너 패널입니다.
 */
export default function SpawnerPanel({
  controller,
  layoutState,
}: RedDokiaViewRenderProps) {
  const [seq, setSeq] = useState(2);
  const runtimeCount = Object.keys(layoutState.runtimeViews ?? {}).length;

  const spawnCustomEntity = () => {
    const n = seq;
    setSeq(n + 1);
    controller.openView(`entity-custom-${n}`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: `Entity Detail #${n}`,
      renamable: true,
      params: { entityName: `ScoutDrone_${n}`, hp: 80 + n * 25 },
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Spawner</h3>
      <ul>
        <li>
          Clone <code>entity-template</code> with custom <code>params</code> via{' '}
          <code>openView()</code>
        </li>
        <li>
          Active runtime views: <strong>{runtimeCount}</strong>
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() =>
            controller.openView('entity-dragon', {
              templateId: 'entity-template',
              targetGroupId: 'contents',
              title: 'Dragon Boss',
              badge: 'BOSS',
              renamable: true,
              params: { entityName: 'DragonBoss', hp: 950 },
            })
          }
        >
          + Open &quot;Dragon Boss&quot; (HP 950)
        </button>
        <button type="button" onClick={spawnCustomEntity}>
          + Spawn Entity Detail #{seq} (params)
        </button>
        <button
          type="button"
          onClick={() => controller.focusAdjacentGroup('right')}
        >
          Focus Right →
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
