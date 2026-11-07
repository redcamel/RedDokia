import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GameStudioExample } from './scenarios/game-studio';
import { Step1BasicSplitExample } from './scenarios/step1-basic-split';
import { Step2NestedGridExample } from './scenarios/step2-nested-grid';
import { Step3MultiTabsZeroUnmountExample } from './scenarios/step3-multi-tabs-zero-unmount';
import { Step4EdgeSlotsExample } from './scenarios/step4-edge-slots';
import { Step5TabStatesAndGuardsExample } from './scenarios/step5-tab-states-and-guards';
import { Step6DynamicViewsAndParamsExample } from './scenarios/step6-dynamic-views-and-params';
import { Step7HeaderAndContextMenuExample } from './scenarios/step7-header-and-context-menu';
import { Step8ShellSlotsAndThemesExample } from './scenarios/step8-shell-slots-and-themes';
import { Step9ResizeAndPersistenceExample } from './scenarios/step9-resize-and-persistence';

type ScenarioId =
  | 'game-studio'
  | 'step1-basic-split'
  | 'step2-nested-grid'
  | 'step3-multi-tabs-zero-unmount'
  | 'step4-edge-slots'
  | 'step5-tab-states-and-guards'
  | 'step6-dynamic-views-and-params'
  | 'step7-header-and-context-menu'
  | 'step8-shell-slots-and-themes'
  | 'step9-resize-and-persistence';

const SCENARIOS: {
  id: ScenarioId;
  shortLabel: string;
  fullTitle: string;
  badge: string;
}[] = [
  {
    id: 'game-studio',
    shortLabel: 'Showcase',
    fullTitle: 'Showcase. 3D Game & Shader Studio',
    badge: 'STUDIO'
  },
  {
    id: 'step1-basic-split',
    shortLabel: 'Step 1',
    fullTitle: 'Step 1. 기초 2분할 & 미니멀 쉘 (row / col)',
    badge: 'SPLIT'
  },
  {
    id: 'step2-nested-grid',
    shortLabel: 'Step 2',
    fullTitle: 'Step 2. 중첩 그리드 & 최외곽 Root-Edge 분할',
    badge: 'NESTED'
  },
  {
    id: 'step3-multi-tabs-zero-unmount',
    shortLabel: 'Step 3',
    fullTitle: 'Step 3. 다중 탭 & Zero-Unmount 상태 보존',
    badge: 'PORTAL'
  },
  {
    id: 'step4-edge-slots',
    shortLabel: 'Step 4',
    fullTitle: 'Step 4. 5-Corner EdgeSlot 사이드 & 하단 독',
    badge: 'EDGE'
  },
  {
    id: 'step5-tab-states-and-guards',
    shortLabel: 'Step 5',
    fullTitle: 'Step 5. 탭 상태 제어 (dirty · pinned · 닫기 가드)',
    badge: 'PIN/DIRTY'
  },
  {
    id: 'step6-dynamic-views-and-params',
    shortLabel: 'Step 6',
    fullTitle: 'Step 6. 동적 탭 무제한 생성 & params 주입',
    badge: 'DYNAMIC'
  },
  {
    id: 'step7-header-and-context-menu',
    shortLabel: 'Step 7',
    fullTitle: 'Step 7. 그룹 헤더 액션 & 우클릭 메뉴 확장',
    badge: 'MENU/SLOTS'
  },
  {
    id: 'step8-shell-slots-and-themes',
    shortLabel: 'Step 8',
    fullTitle: 'Step 8. TopBar / StatusBar 슬롯 & 커스텀 테마',
    badge: 'THEME'
  },
  {
    id: 'step9-resize-and-persistence',
    shortLabel: 'Step 9',
    fullTitle: 'Step 9. 120fps 리사이즈 & 스토리지 버전/JSON',
    badge: 'PERSIST'
  }
];

export function App() {
  const [activeScenario, setActiveScenario] = useState<ScenarioId>('game-studio');

  const currentIdx = SCENARIOS.findIndex(s => s.id === activeScenario);
  const currentMeta = SCENARIOS[currentIdx] || SCENARIOS[0];

  const goPrev = () => {
    const prevIdx = (currentIdx - 1 + SCENARIOS.length) % SCENARIOS.length;
    setActiveScenario(SCENARIOS[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (currentIdx + 1) % SCENARIOS.length;
    setActiveScenario(SCENARIOS[nextIdx].id);
  };

  return (
    <div className="w-full h-screen flex flex-col overflow-hidden bg-[#0D0E11] text-[#DFE1E5] select-none">
      {/* 상단 Step-by-Step 커리큘럼 네비게이션 바 */}
      <div className="h-10 px-3 bg-[#14161A] border-b border-[#2B2D30] flex items-center justify-between gap-2 shrink-0 text-xs z-40">
        <div className="flex items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar">
          <span className="font-mono font-bold text-[#00CDD7] flex items-center gap-1 shrink-0 mr-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>REDDOKIA</span>
          </span>

          {SCENARIOS.map(sc => {
            const isActive = activeScenario === sc.id;
            const isShowcase = sc.id === 'game-studio';
            return (
              <button
                key={sc.id}
                type="button"
                title={sc.fullTitle}
                onClick={() => setActiveScenario(sc.id)}
                className={`px-2 py-1 rounded-md font-medium flex items-center gap-1 transition-all shrink-0 ${
                  isActive
                    ? isShowcase
                      ? 'bg-gradient-to-r from-[#3574F0] to-[#00CDD7] text-white font-bold shadow-sm'
                      : 'bg-[#3574F0] text-white font-bold shadow-sm'
                    : 'bg-[#1E1F22] text-[#868A91] hover:text-[#DFE1E5] hover:bg-[#2B2D30]'
                }`}
              >
                <span>{sc.shortLabel}</span>
                <span
                  className={`text-[9px] font-mono px-1 rounded ${
                    isActive
                      ? 'bg-black/30 text-white'
                      : 'bg-[#2B2D30] text-[#6F737A]'
                  }`}
                >
                  {sc.badge}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden xl:inline-block text-[11px] text-[#A8ADBD] font-medium truncate max-w-[280px]">
            {currentMeta.fullTitle}
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goPrev}
              title="이전 스텝"
              className="p-1 rounded bg-[#1E1F22] hover:bg-[#2B2D30] text-[#DFE1E5] border border-[#2B2D30]"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              title="다음 스텝"
              className="p-1 rounded bg-[#1E1F22] hover:bg-[#2B2D30] text-[#DFE1E5] border border-[#2B2D30]"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href="/docs/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 rounded-md font-semibold flex items-center gap-1.5 bg-[#00CDD7]/15 hover:bg-[#00CDD7]/25 text-[#00CDD7] border border-[#00CDD7]/30 transition-colors shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Docs</span>
          </a>
        </div>
      </div>

      {/* 선택된 시나리오 워크벤치 영역 */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        {activeScenario === 'game-studio' && <GameStudioExample />}
        {activeScenario === 'step1-basic-split' && <Step1BasicSplitExample />}
        {activeScenario === 'step2-nested-grid' && <Step2NestedGridExample />}
        {activeScenario === 'step3-multi-tabs-zero-unmount' && (
          <Step3MultiTabsZeroUnmountExample />
        )}
        {activeScenario === 'step4-edge-slots' && <Step4EdgeSlotsExample />}
        {activeScenario === 'step5-tab-states-and-guards' && (
          <Step5TabStatesAndGuardsExample />
        )}
        {activeScenario === 'step6-dynamic-views-and-params' && (
          <Step6DynamicViewsAndParamsExample />
        )}
        {activeScenario === 'step7-header-and-context-menu' && (
          <Step7HeaderAndContextMenuExample />
        )}
        {activeScenario === 'step8-shell-slots-and-themes' && (
          <Step8ShellSlotsAndThemesExample />
        )}
        {activeScenario === 'step9-resize-and-persistence' && (
          <Step9ResizeAndPersistenceExample />
        )}
      </div>
    </div>
  );
}

export default App;
