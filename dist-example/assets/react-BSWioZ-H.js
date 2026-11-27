var e=`import { useState } from 'react';
import { RedDokia, type RedDokiaResizeEvent } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Demonstrates host-level \`onViewResize\` telemetry combined with panel-level \`width\`/\`height\` and \`isActive\`/\`visible\` rAF pause/resume.
 * [KO] 호스트 레벨 \`onViewResize\` 이벤트 수신과 패널 내부 \`width\`/\`height\`·\`isActive\`/\`visible\` 기반 rAF 일시정지/재개를 시연합니다.
 */
export default function App() {
  const [lastResize, setLastResize] = useState<RedDokiaResizeEvent | null>(null);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '6px 12px',
          borderBottom: '1px solid var(--rd-border)',
          background: 'var(--rd-group-header-bg)',
          fontSize: 12.5,
        }}
      >
        <span>Last <code>onViewResize</code>:</span>
        <strong>
          {lastResize
            ? \`\${lastResize.viewId} → \${Math.round(lastResize.width)} × \${Math.round(lastResize.height)}px\`
            : 'Drag the center sash to observe resize events'}
        </strong>
      </header>
      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          views={viewsSchema}
          layout={layoutSchema}
          onViewResize={(evt) => setLastResize(evt)}
        />
      </div>
    </div>
  );
}
`;export{e as default};