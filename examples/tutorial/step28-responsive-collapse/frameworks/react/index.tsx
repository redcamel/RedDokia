import { useState } from 'react';
import { RedDokia } from 'reddokia/react';
import { step28LayoutSchema } from '../../layoutSchema';
import { step28ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 28 Responsive Auto-Collapse workspace with a viewport width simulator bar in React.
 * [KO] React 환경에서 뷰포트 가로 폭 시뮬레이터 바와 함께 `responsiveCollapse` 반응형 자동 접힘 워크스페이스를 렌더링합니다.
 */
export function Step28ResponsiveCollapseExample() {
  const [simWidth, setSimWidth] = useState<number | null>(null);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--rd-shell-bg)' }}>
      {/* [EN] Viewport Width Simulator Bar (<920px hides Right, <680px hides Left+Right) */}
      {/* [KO] 반응형 자동 접힘 임계값(<920px 우측 접힘, <680px 좌+우 접힘) 테스트용 시뮬레이터 바 */}
      <div
        style={{
          minHeight: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '6px 14px',
          background: 'var(--rd-group-header-bg)',
          borderBottom: '1px solid var(--rd-border)',
          color: 'var(--rd-text-main)',
          fontSize: 13,
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          onClick={() => setSimWidth(null)}
          style={{
            minHeight: 30,
            padding: '5px 12px',
            borderRadius: 8,
            border: simWidth === null ? '1px solid var(--rd-accent)' : '1px solid var(--rd-border)',
            background: simWidth === null ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
            color: simWidth === null ? '#fff' : 'var(--rd-text-main)',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          Full 100%
        </button>
        <button
          type="button"
          onClick={() => setSimWidth(840)}
          style={{
            minHeight: 30,
            padding: '5px 12px',
            borderRadius: 8,
            border: simWidth === 840 ? '1px solid var(--rd-accent)' : '1px solid var(--rd-border)',
            background: simWidth === 840 ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
            color: simWidth === 840 ? '#fff' : 'var(--rd-text-main)',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          840px (&lt;920 Hide Right)
        </button>
        <button
          type="button"
          onClick={() => setSimWidth(620)}
          style={{
            minHeight: 30,
            padding: '5px 12px',
            borderRadius: 8,
            border: simWidth === 620 ? '1px solid var(--rd-accent)' : '1px solid var(--rd-border)',
            background: simWidth === 620 ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
            color: simWidth === 620 ? '#fff' : 'var(--rd-text-main)',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          620px (&lt;680 Hide Left+Right)
        </button>
        <input
          type="range"
          min={520}
          max={1200}
          value={simWidth ?? 1040}
          onChange={(e) => setSimWidth(Number(e.target.value))}
          style={{ width: 140, cursor: 'pointer', accentColor: 'var(--rd-accent-teal)' }}
        />
        <span
          style={{
            padding: '4px 10px',
            borderRadius: 6,
            background: 'var(--rd-panel-bg)',
            border: '1px solid var(--rd-border)',
            fontFamily: 'var(--rd-font-mono)',
            fontSize: 12.5,
            fontWeight: 600,
          }}
        >
          {simWidth === null ? '100%' : `${simWidth}px`}
        </span>
      </div>

      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            width: simWidth ?? '100%',
            maxWidth: '100%',
            height: '100%',
            display: 'flex',
          }}
        >
          <RedDokia
            views={step28ViewsSchema}
            defaultLayout={step28LayoutSchema}
            responsiveCollapse
            showTopBar={false}
            showStatusBar={false}
          />
        </div>
      </div>
    </div>
  );
}

export default Step28ResponsiveCollapseExample;
