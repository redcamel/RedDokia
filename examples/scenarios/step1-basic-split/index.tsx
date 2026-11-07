import React, { useState } from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { STEP1_VIEWS } from './views';
import { STEP1_LAYOUT } from './layout';

export function Step1BasicSplitExample() {
  const [minimalShell, setMinimalShell] = useState(true);

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      <div className="h-7 px-3 bg-[#181A1F] border-b border-[#2B2D30] flex items-center justify-between text-[11px] shrink-0">
        <span className="text-[#868A91]">
          <strong className="text-white">Step 1 핵심:</strong> 가장 단순한{' '}
          <code className="text-cyan-300">type: 'row'</code> 2분할 스키마와 순수 그리드 모드(
          <code className="text-amber-300">showTopBar={'{false}'}</code>)
        </span>
        <button
          type="button"
          onClick={() => setMinimalShell(p => !p)}
          className="px-2 py-0.5 rounded bg-[#2B2D30] hover:bg-[#3574F0] text-white font-mono text-[10px] transition-colors"
        >
          {minimalShell ? '상단/하단 바 켜기 (IDE Shell)' : '순수 그리드 모드 (Minimal Shell)'}
        </button>
      </div>
      <div className="flex-1 min-h-0">
        <RedDokiaWorkbench
          title="Step 1: Basic 2-Way Split"
          logoText="S1"
          showTopBar={!minimalShell}
          showEdgeBars={false}
          showStatusBar={!minimalShell}
          storageKey="reddokia-step1-v2"
          views={STEP1_VIEWS}
          defaultLayout={STEP1_LAYOUT}
        />
      </div>
    </div>
  );
}

export default Step1BasicSplitExample;
