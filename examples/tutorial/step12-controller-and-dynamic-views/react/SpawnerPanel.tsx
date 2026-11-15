import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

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
      targetGroupId: 'center',
      title: `Entity #${n}`,
      renamable: true,
      params: { entityName: `ScoutDrone_${n}`, hp: 80 + n * 25 },
    });
  };

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 12 · Controller &amp; Dynamic Views
      </div>
      <div className="rd-panel-body">
        Clone <code className="rd-panel-inline-code">entity-template</code> with custom{' '}
        <code className="rd-panel-inline-code">params</code> or drive group focus:
      </div>
      <button
        type="button"
        className="rd-panel-btn rd-panel-btn--primary"
        onClick={() =>
          controller.openView('entity-dragon', {
            templateId: 'entity-template',
            targetGroupId: 'center',
            title: 'Dragon Boss',
            badge: 'BOSS',
            renamable: true,
            params: { entityName: 'DragonBoss', hp: 950 },
          })
        }
      >
        + Open &quot;Dragon Boss&quot; (HP 950)
      </button>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={spawnCustomEntity}
      >
        + Spawn Entity #{seq} (params)
      </button>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.focusAdjacentGroup('right')}
        >
          Focus Right →
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleMaximizeGroup('center')}
        >
          Maximize Center
        </button>
      </div>
      <div className="rd-panel-mono-card">
        runtimeViews: <strong>{runtimeCount}</strong>
      </div>
    </div>
  );
}
