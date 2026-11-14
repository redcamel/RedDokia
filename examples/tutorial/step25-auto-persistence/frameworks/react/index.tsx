import { useState } from 'react';
import { RedDokia } from 'reddokia/react';
import { step25LayoutSchema } from '../../layoutSchema';
import { step25ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 25 Auto-Persistence workspace in React with a `storageVersion` (`v1`/`v2`) and `Remount` simulator bar.
 * [KO] `storageKey`, `storageVersion` 전환 및 `Remount` 시뮬레이터 바가 포함된 Step 25 자동 영속화 워크스페이스를 렌더링합니다.
 */
export function Step25AutoPersistenceExample() {
  const [schemaVer, setSchemaVer] = useState<'v1' | 'v2'>('v1');
  const [mountSeq, setMountSeq] = useState(1);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* [EN] Simulator bar to test reload persistence (`Remount`) and version migration (`v1` vs `v2`) */}
      {/* [KO] 새로고침 복원(`Remount`) 및 스키마 버전 마이그레이션(`v1` ↔ `v2`)을 테스트하는 시뮬레이터 바 */}
      <div
        style={{
          minHeight: 40,
          padding: '6px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          borderBottom: '1px solid var(--rd-border)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 13,
        }}
      >
        <strong>storageVersion:</strong>
        <button type="button" onClick={() => setSchemaVer('v1')}>
          v1
        </button>
        <button type="button" onClick={() => setSchemaVer('v2')}>
          v2 (Invalidate Cache)
        </button>
        <button type="button" onClick={() => setMountSeq((n) => n + 1)}>
          Remount (#{mountSeq})
        </button>
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          key={`${schemaVer}-${mountSeq}`}
          views={step25ViewsSchema}
          defaultLayout={step25LayoutSchema}
          storageKey="reddokia-tutorial-step25"
          storageVersion={schemaVer}
          showTopBar={false}
          showStatusBar={false}
          showEdgeBars={false}
        />
      </div>
    </div>
  );
}

export default Step25AutoPersistenceExample;
