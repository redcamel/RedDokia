import { useState } from 'react';
import { RedDokia } from 'reddokia/react';
import { step04LayoutSchema } from '../../layoutSchema';
import { step04ViewsSchema } from './viewsSchema';

const WIDTH_OPTIONS = ['100%', '860px', '720px'] as const;
type WidthOption = (typeof WIDTH_OPTIONS)[number];

/**
 * [EN] Mounts the constrained 3-column workspace (`minSize`, `maxSize`, `fixed`, `snap`) with a container width simulator bar in React.
 * [KO] React 환경에서 컨테이너 폭 시뮬레이터 바와 함께 크기 제약(`minSize`/`maxSize`), 고정 픽셀(`fixed`), 자동 스냅(`snap`) 워크스페이스를 렌더링합니다.
 */
export function Step04ConstraintsFixedExample() {
  const [containerWidth, setContainerWidth] = useState<WidthOption>('100%');

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* [EN] Container Width Simulator Bar to test `fixed: true` pixel preservation */}
      {/* [KO] `fixed: true` 픽셀 폭 유지 동작을 확인하기 위한 컨테이너 폭 시뮬레이터 바 */}
      <div
        style={{
          minHeight: 40,
          padding: '6px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--rd-border)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 13,
        }}
      >
        <span>
          Container Width Simulator: <strong>{containerWidth}</strong> (Left Fixed stays 220px)
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          {WIDTH_OPTIONS.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setContainerWidth(w)}
              style={{
                padding: '4px 12px',
                borderRadius: 6,
                border: '1px solid var(--rd-border)',
                background: containerWidth === w ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
                color: containerWidth === w ? '#fff' : 'var(--rd-text-main)',
                cursor: 'pointer',
              }}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, width: containerWidth, maxWidth: '100%', margin: '0 auto' }}>
        <RedDokia
          views={step04ViewsSchema}
          defaultLayout={step04LayoutSchema}
          showTopBar={false}
          showStatusBar={false}
        />
      </div>
    </div>
  );
}

export default Step04ConstraintsFixedExample;
