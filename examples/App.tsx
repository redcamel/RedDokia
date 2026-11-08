import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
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
  if (typeof window === 'undefined') return 'showcase-webgpu-studio';
  const raw = window.location.hash.replace(/^#/, '').trim();
  const found = CURRICULUM_STEPS.find(s => s.id === raw);
  return found ? found.id : 'showcase-webgpu-studio';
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
        s.specBadge.toLowerCase().includes(q) ||
        s.keywords.some(k => k.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  return (
    <div className="w-full h-screen flex flex-col overflow-hidden bg-[#0D0E11] text-[#DFE1E5] select-none antialiased">
      {/* Top Action Header */}
      <header className="h-11 px-3.5 bg-[#13151A] border-b border-[#262930] flex items-center justify-between gap-3 shrink-0 z-40">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(v => !v)}
            title={sidebarOpen ? '커리큘럼 사이드바 접기' : '커리큘럼 사이드바 펼치기'}
            className="w-7 h-7 rounded-[6px] flex items-center justify-center bg-[#1C1E24] hover:bg-[#262932] text-[#DFE1E5] border border-[#2B2E37] transition-colors shrink-0"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="w-3.5 h-3.5 text-[#00CDD7]" />
            ) : (
              <PanelLeftOpen className="w-3.5 h-3.5 text-[#00CDD7]" />
            )}
          </button>

          <div className="flex items-center gap-1.5 font-mono font-semibold text-[12px] tracking-tight text-[#00CDD7] shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            <span>REDDOKIA</span>
          </div>

          <span className="h-3.5 w-px bg-[#2B2E37]" aria-hidden="true" />

          <div className="flex items-center gap-2 min-w-0 truncate">
            <span className="h-5 px-2 rounded-[5px] bg-[#3574F0]/20 border border-[#3574F0]/40 text-[#70A7FF] font-mono font-semibold text-[11px] flex items-center shrink-0 tabular-nums">
              {currentStep.stepBadge}
            </span>
            <span className="hidden md:inline-flex items-center gap-1 h-5 px-2 rounded-[5px] bg-[#00CDD7]/12 border border-[#00CDD7]/30 text-[#00CDD7] font-mono text-[10.5px] shrink-0 tabular-nums">
              <Cpu className="w-3 h-3" />
              <span>{currentStep.specBadge}</span>
            </span>
            <span className="text-[13.5px] font-semibold text-[#F1F3F7] truncate tracking-[-0.015em]">
              {currentStep.fullTitle}
            </span>
            <span className="hidden 2xl:inline-flex items-center h-5 px-2 rounded-[5px] bg-[#1C202B] border border-[#2D3343] text-[#9BA3B4] font-mono text-[11px] shrink-0">
              {currentStep.atomicFeature}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Reset Current Step */}
          <button
            type="button"
            onClick={() => setResetNonce(n => n + 1)}
            title="현재 시나리오 인스턴스를 초기 상태로 즉시 리셋"
            className="h-7 px-2.5 rounded-[6px] text-[12px] font-medium flex items-center gap-1.5 bg-[#1C1E24] hover:bg-[#262932] text-[#DFE1E5] border border-[#2B2E37] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#E5A00D]" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {/* Toggle Source Code Inspector Drawer */}
          <button
            type="button"
            onClick={() => setCodeDrawerOpen(v => !v)}
            title="현재 시나리오의 layout.ts / views.tsx / index.tsx 소스 코드 열기/닫기"
            className={`h-7 px-2.5 rounded-[6px] text-[12px] font-medium flex items-center gap-1.5 border transition-all ${
              codeDrawerOpen
                ? 'bg-[#3574F0] border-[#3574F0] text-white shadow-sm'
                : 'bg-[#1C1E24] hover:bg-[#262932] border-[#2B2E37] text-[#DFE1E5]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code</span>
          </button>

          <span className="h-3.5 w-px bg-[#2B2E37] mx-0.5" aria-hidden="true" />

          {/* Prev / Next Step Navigation */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goPrev}
              title="이전 시나리오"
              className="w-7 h-7 rounded-[6px] flex items-center justify-center bg-[#1C1E24] hover:bg-[#262932] text-[#DFE1E5] border border-[#2B2E37] transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11.5px] font-mono tabular-nums text-[#8E939E] px-1">
              {currentIdx + 1}/{CURRICULUM_STEPS.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              title="다음 시나리오"
              className="w-7 h-7 rounded-[6px] flex items-center justify-center bg-[#1C1E24] hover:bg-[#262932] text-[#DFE1E5] border border-[#2B2E37] transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href="/docs/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="h-7 px-2.5 rounded-[6px] text-[12px] font-medium flex items-center gap-1.5 bg-[#00CDD7]/12 hover:bg-[#00CDD7]/20 text-[#00CDD7] border border-[#00CDD7]/25 transition-colors"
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
          <aside className="w-[280px] bg-[#111318] border-r border-[#262930] flex flex-col shrink-0 z-30">
            {/* Search Input */}
            <div className="p-2.5 border-b border-[#262930]">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-[#787D87] absolute left-2.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="검색 (preview, drawer, alt, undo...)"
                  className="w-full h-8 pl-8 pr-2.5 rounded-[7px] bg-[#181B22] border border-[#2A2D36] text-[12.5px] text-[#E6E8EC] placeholder-[#707580] focus:outline-none focus:border-[#3574F0] transition-colors"
                />
              </div>
            </div>

            {/* Track & Step List */}
            <div className="flex-1 min-h-0 overflow-y-auto p-2 space-y-3.5">
              {CURRICULUM_TRACKS.map(track => {
                const trackSteps = filteredSteps.filter(
                  s => s.trackId === track.id
                );
                if (trackSteps.length === 0) return null;

                return (
                  <div key={track.id} className="space-y-1">
                    <div className="px-2 py-1">
                      <div className="text-[11px] font-semibold text-[#9BA1B0] uppercase tracking-[0.04em]">
                        {track.title}
                      </div>
                      <div className="text-[11px] text-[#686D78] truncate mt-0.5">
                        {track.subtitle}
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      {trackSteps.map(step => {
                        const isSelected = step.id === activeStepId;
                        const isShowcase = step.trackId === 'showcase';
                        return (
                          <button
                            key={step.id}
                            type="button"
                            onClick={() => selectStep(step.id)}
                            className={`relative w-full px-2.5 py-1.5 rounded-[7px] text-left transition-all flex items-center justify-between gap-2 ${
                              isSelected
                                ? isShowcase
                                  ? 'bg-[#3574F0]/22 text-white border border-[#00CDD7]/45 font-semibold'
                                  : 'bg-[#3574F0]/18 text-white border border-[#3574F0]/40 font-semibold'
                                : 'border border-transparent text-[#B4B9C6] hover:text-[#F1F3F7] hover:bg-[#191C24]'
                            }`}
                          >
                            {isSelected && (
                              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[2.5px] h-4 rounded-full bg-[#00CDD7]" />
                            )}
                            <div className="min-w-0 truncate pl-0.5">
                              <div className="text-[12.5px] leading-snug truncate tracking-[-0.01em]">
                                {step.shortTitle}
                              </div>
                              <div
                                className={`text-[10.5px] font-mono truncate mt-0.5 ${
                                  isSelected
                                    ? 'text-[#70A7FF]'
                                    : 'text-[#6D727E]'
                                }`}
                              >
                                {step.atomicFeature}
                              </div>
                            </div>
                            <span
                              className={`px-1.5 py-0.5 rounded-[4px] text-[10px] font-mono tabular-nums shrink-0 ${
                                isSelected
                                  ? 'bg-[#3574F0] text-white font-semibold'
                                  : isShowcase
                                    ? 'bg-[#00CDD7]/15 text-[#00CDD7]'
                                    : 'bg-[#1B1E26] text-[#868A91]'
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
          specBadge={currentStep.specBadge}
          atomicFeature={currentStep.atomicFeature}
          files={currentStep.files}
        />
      </div>
    </div>
  );
}

export default App;
