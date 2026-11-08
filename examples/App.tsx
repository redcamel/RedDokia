import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Search,
  Sparkles
} from 'lucide-react';
import { CodeInspectorDrawer } from './components/CodeInspectorDrawer';
import {
  CURRICULUM_STEPS,
  CURRICULUM_TRACKS,
  type CurriculumStepItem
} from './curriculumRegistry';

function getStepIdFromHash(): string {
  if (typeof window === 'undefined') return 'step01-basic-row-col';
  const raw = window.location.hash.replace(/^#/, '').trim();
  const found = CURRICULUM_STEPS.find(s => s.id === raw);
  return found ? found.id : 'step01-basic-row-col';
}

export function App() {
  const [activeStepId, setActiveStepId] = useState<string>(getStepIdFromHash);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [codeDrawerOpen, setCodeDrawerOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [resetNonce, setResetNonce] = useState(0);

  // URL #hash 양방향 동기화
  useEffect(() => {
    const onHashChange = () => {
      setActiveStepId(getStepIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const selectStep = (id: string) => {
    setActiveStepId(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const currentIdx = Math.max(
    0,
    CURRICULUM_STEPS.findIndex(s => s.id === activeStepId)
  );
  const currentStep: CurriculumStepItem =
    CURRICULUM_STEPS[currentIdx] || CURRICULUM_STEPS[0];
  const ActiveComponent = currentStep.Component;

  const goPrev = () => {
    const prevIdx =
      (currentIdx - 1 + CURRICULUM_STEPS.length) % CURRICULUM_STEPS.length;
    selectStep(CURRICULUM_STEPS[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (currentIdx + 1) % CURRICULUM_STEPS.length;
    selectStep(CURRICULUM_STEPS[nextIdx].id);
  };

  const filteredSteps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CURRICULUM_STEPS;
    return CURRICULUM_STEPS.filter(
      s =>
        s.shortTitle.toLowerCase().includes(q) ||
        s.fullTitle.toLowerCase().includes(q) ||
        s.atomicFeature.toLowerCase().includes(q) ||
        s.stepBadge.toLowerCase().includes(q) ||
        s.keywords.some(k => k.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  return (
    <div className="w-full h-screen flex flex-col overflow-hidden bg-[#0D0E11] text-[#DFE1E5] select-none">
      {/* Top Action Header */}
      <header className="h-12 px-3.5 bg-[#14161B] border-b border-[#2B2D30] flex items-center justify-between gap-3 shrink-0 z-40">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(v => !v)}
            title={sidebarOpen ? '커리큘럼 사이드바 접기' : '커리큘럼 사이드바 펼치기'}
            className="p-1.5 rounded-md bg-[#1E1F22] hover:bg-[#2B2D30] text-[#DFE1E5] border border-[#2B2D30] transition-colors"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="w-4 h-4 text-[#00CDD7]" />
            ) : (
              <PanelLeftOpen className="w-4 h-4 text-[#00CDD7]" />
            )}
          </button>

          <div className="flex items-center gap-1.5 font-mono font-bold text-[13px] text-[#00CDD7] shrink-0">
            <Sparkles className="w-4 h-4" />
            <span>REDDOKIA PLAYGROUND</span>
          </div>

          <span className="text-[#393B40]">|</span>

          <div className="flex items-center gap-2 min-w-0 truncate">
            <span className="px-2 py-0.5 rounded bg-[#3574F0] text-white font-mono font-bold text-[11px] shrink-0">
              {currentStep.stepBadge}
            </span>
            <span className="text-[14px] font-bold text-white truncate tracking-[-0.015em]">
              {currentStep.fullTitle}
            </span>
            <span className="hidden lg:inline-block px-2 py-0.5 rounded bg-[#00CDD7]/15 border border-[#00CDD7]/30 text-[#00CDD7] font-mono text-[11.5px] shrink-0">
              {currentStep.atomicFeature}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Reset Current Step */}
          <button
            type="button"
            onClick={() => setResetNonce(n => n + 1)}
            title="현재 스텝의 레이아웃과 상태를 초기 상태로 즉시 리셋"
            className="px-3 py-1.5 rounded-md text-[12.5px] font-medium flex items-center gap-1.5 bg-[#1E1F22] hover:bg-[#2B2D30] text-[#DFE1E5] border border-[#2B2D30] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#E5A00D]" />
            <span className="hidden sm:inline">Reset Step</span>
          </button>

          {/* Toggle Source Code Inspector Drawer */}
          <button
            type="button"
            onClick={() => setCodeDrawerOpen(v => !v)}
            title="현재 스텝의 layout.ts / views.tsx / index.tsx 소스 코드 열기/닫기"
            className={`px-3 py-1.5 rounded-md text-[12.5px] font-semibold flex items-center gap-1.5 border transition-all ${
              codeDrawerOpen
                ? 'bg-[#3574F0] border-[#3574F0] text-white shadow-sm'
                : 'bg-[#1E1F22] hover:bg-[#2B2D30] border-[#2B2D30] text-[#DFE1E5]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Source Code</span>
          </button>

          {/* Prev / Next Step Navigation */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goPrev}
              title="이전 스텝"
              className="p-1.5 rounded-md bg-[#1E1F22] hover:bg-[#2B2D30] text-[#DFE1E5] border border-[#2B2D30]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[12px] font-mono text-[#868A91] px-1">
              {currentIdx + 1}/{CURRICULUM_STEPS.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              title="다음 스텝"
              className="p-1.5 rounded-md bg-[#1E1F22] hover:bg-[#2B2D30] text-[#DFE1E5] border border-[#2B2D30]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <a
            href="/docs/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-md text-[12.5px] font-semibold flex items-center gap-1.5 bg-[#00CDD7]/15 hover:bg-[#00CDD7]/25 text-[#00CDD7] border border-[#00CDD7]/30 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Docs</span>
          </a>
        </div>
      </header>

      {/* Main Playground Body: Left Curriculum Sidebar + Center Workbench + Right Source Code Drawer */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Categorized Curriculum Sidebar */}
        {sidebarOpen && (
          <aside className="w-74 bg-[#121419] border-r border-[#2B2D30] flex flex-col shrink-0 z-30">
            {/* Search Input */}
            <div className="p-3 border-b border-[#2B2D30]">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-[#6F737A] absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="단위 기능 검색 (예: snap, dirty, popout...)"
                  className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#1B1D24] border border-[#2B2D30] text-[13px] text-[#DFE1E5] placeholder-[#6F737A] focus:outline-none focus:border-[#3574F0]"
                />
              </div>
            </div>

            {/* Track & Step List */}
            <div className="flex-1 min-h-0 overflow-y-auto p-2.5 space-y-4">
              {CURRICULUM_TRACKS.map(track => {
                const trackSteps = filteredSteps.filter(
                  s => s.trackId === track.id
                );
                if (trackSteps.length === 0) return null;

                return (
                  <div key={track.id} className="space-y-1.5">
                    <div className="px-2.5 py-1">
                      <div className="text-[11.5px] font-bold text-[#A8ADBD] uppercase tracking-wider">
                        {track.title}
                      </div>
                      <div className="text-[11px] text-[#6F737A] truncate mt-0.5">
                        {track.subtitle}
                      </div>
                    </div>

                    <div className="space-y-1">
                      {trackSteps.map(step => {
                        const isSelected = step.id === activeStepId;
                        const isStudio = step.id === 'game-studio';
                        return (
                          <button
                            key={step.id}
                            type="button"
                            onClick={() => selectStep(step.id)}
                            className={`w-full px-3 py-2 rounded-lg text-left transition-all flex items-center justify-between gap-2 ${
                              isSelected
                                ? isStudio
                                  ? 'bg-gradient-to-r from-[#3574F0] to-[#00CDD7] text-white font-bold shadow-sm'
                                  : 'bg-[#3574F0] text-white font-semibold shadow-sm'
                                : 'text-[#A8ADBD] hover:text-white hover:bg-[#1E2128]'
                            }`}
                          >
                            <div className="min-w-0 truncate">
                              <div className="text-[13.5px] leading-snug truncate">
                                {step.shortTitle}
                              </div>
                              <div
                                className={`text-[11.5px] font-mono truncate mt-0.5 ${
                                  isSelected
                                    ? 'text-white/85'
                                    : 'text-[#6F737A]'
                                }`}
                              >
                                {step.atomicFeature}
                              </div>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded text-[10.5px] font-mono shrink-0 ${
                                isSelected
                                  ? 'bg-black/30 text-white font-bold'
                                  : 'bg-[#1E2027] text-[#868A91]'
                              }`}
                            >
                              {step.stepBadge.replace('STEP ', 'S')}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* Center Workbench Stage */}
        <main className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
          <ActiveComponent key={`${currentStep.id}-${resetNonce}`} />
        </main>

        {/* Right Live Source Code Inspector Drawer */}
        <CodeInspectorDrawer
          open={codeDrawerOpen}
          onClose={() => setCodeDrawerOpen(false)}
          stepTitle={currentStep.shortTitle}
          atomicFeature={currentStep.atomicFeature}
          files={currentStep.files}
        />
      </div>
    </div>
  );
}

export default App;
