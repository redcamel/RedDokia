import React, { useRef, useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from 'reddokia';
import { STEP9_VIEWS } from './views';
import { STEP9_LAYOUT } from './layout';

export function Step9ResizeAndPersistenceExample() {
  const dockRef = useRef<RedDokiaController>(null);
  const [storageVersion, setStorageVersion] = useState<'1.0' | '2.0'>('1.0');
  const [lastResizeText, setLastResizeText] = useState(
    '가운데 Sash를 드래그해 보세요 (120fps Zero-Allocation)'
  );

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      <div className="h-8 px-3 bg-[#181A1F] border-b border-[#2B2D30] flex items-center justify-between text-[11px] shrink-0">
        <div className="flex items-center gap-2 font-mono">
          <span className="text-emerald-400 font-bold">onViewResize:</span>
          <span className="text-[#DFE1E5]">{lastResizeText}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#868A91]">storageVersion 테스트:</span>
          {(['1.0', '2.0'] as const).map(ver => (
            <button
              key={ver}
              type="button"
              onClick={() => setStorageVersion(ver)}
              className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                storageVersion === ver
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-[#2B2D30] text-[#DFE1E5]'
              }`}
            >
              v{ver}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <RedDokiaWorkbench
          key={storageVersion}
          ref={dockRef}
          title="Step 9: 120fps Resize Event & Storage Versioning"
          logoText="S9"
          showTopBar={false}
          showEdgeBars={false}
          showStatusBar={false}
          storageKey="reddokia-step9-v2"
          storageVersion={storageVersion}
          views={STEP9_VIEWS.map(v =>
            v.id === 'persistence-guide'
              ? {
                  ...v,
                  params: {
                    lastResizeEvent: lastResizeText,
                    storageVersion
                  }
                }
              : v
          )}
          defaultLayout={STEP9_LAYOUT}
          onViewResize={evt => {
            setLastResizeText(
              `${evt.viewId} → ${evt.width}×${evt.height}px (@ ${evt.left},${evt.top})`
            );
          }}
        />
      </div>
    </div>
  );
}

export default Step9ResizeAndPersistenceExample;
