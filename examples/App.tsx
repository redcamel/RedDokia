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
  Sparkles,
  X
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
    <div className="pg-shell">
      {/* Top Action Header */}
      <header className="pg-header">
        <div className="pg-header-left">
          <button
            type="button"
            onClick={() => setSidebarOpen(v => !v)}
            title={sidebarOpen ? '커리큘럼 사이드바 접기' : '커리큘럼 사이드바 펼치기'}
            className="pg-icon-btn cursor-pointer"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="w-4 h-4 text-[#00CDD7]" />
            ) : (
              <PanelLeftOpen className="w-4 h-4 text-[#00CDD7]" />
            )}
          </button>

          <div className="pg-brand">
            <Sparkles className="w-4 h-4" />
            <span>REDDOKIA</span>
          </div>

          <span className="pg-divider" aria-hidden="true" />

          <div className="pg-title-group">
            <span className="pg-badge-step">{currentStep.stepBadge}</span>
            <span className="pg-badge-spec hidden md:inline-flex">
              <Cpu className="w-3.5 h-3.5" />
              <span>{currentStep.specBadge}</span>
            </span>
            <span className="pg-step-title">{currentStep.fullTitle}</span>
            <span className="pg-badge-feature">{currentStep.atomicFeature}</span>
          </div>
        </div>

        <div className="pg-header-right">
          {/* Reset Current Step */}
          <button
            type="button"
            onClick={() => setResetNonce(n => n + 1)}
            title="현재 시나리오 인스턴스를 초기 상태로 즉시 리셋"
            className="pg-btn cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#E5A00D]" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {/* Toggle Source Code Inspector Drawer */}
          <button
            type="button"
            onClick={() => setCodeDrawerOpen(v => !v)}
            title="현재 시나리오의 layoutSchema.ts / viewsSchema.ts / panels.tsx / index.tsx 소스 코드 열기/닫기"
            className={`pg-btn cursor-pointer ${
              codeDrawerOpen ? 'pg-btn-active' : ''
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Code</span>
          </button>

          <span className="pg-divider" aria-hidden="true" />

          {/* Prev / Next Step Navigation */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goPrev}
              title="이전 시나리오"
              className="pg-icon-btn cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="pg-nav-counter">
              {currentIdx + 1}/{CURRICULUM_STEPS.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              title="다음 시나리오"
              className="pg-icon-btn cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <a
            href="/docs/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="pg-btn pg-btn-docs cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden md:inline">Docs</span>
          </a>
        </div>
      </header>

      {/* Main Playground Body: Left Curriculum Sidebar + Center Workbench + Right Source Code Drawer */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Categorized Curriculum Sidebar */}
        {sidebarOpen && (
          <aside className="pg-sidebar">
            {/* Search Input */}
            <div className="pg-search-box">
              <div className="pg-search-input-wrap">
                <Search className="w-4 h-4 pg-search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="시나리오 검색 (preview, drawer, float...)"
                  className="pg-search-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    title="검색어 지우기"
                    className="pg-search-clear cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Track & Step List */}
            <div className="pg-sidebar-scroll">
              {CURRICULUM_TRACKS.map(track => {
                const trackSteps = filteredSteps.filter(
                  s => s.trackId === track.id
                );
                if (trackSteps.length === 0) return null;

                return (
                  <div key={track.id} className="pg-track-group">
                    <div className="pg-track-header">
                      <div className="pg-track-title">{track.title}</div>
                      <div className="pg-track-subtitle">{track.subtitle}</div>
                    </div>

                    <div className="pg-step-list">
                      {trackSteps.map(step => {
                        const isSelected = step.id === activeStepId;
                        const isShowcase = step.trackId === 'showcase';
                        return (
                          <button
                            key={step.id}
                            type="button"
                            onClick={() => selectStep(step.id)}
                            className={`pg-step-item cursor-pointer ${
                              isSelected ? 'pg-step-item-active' : ''
                            } ${isShowcase ? 'pg-step-item-showcase' : ''}`}
                          >
                            {isSelected && <span className="pg-step-indicator" />}
                            <div className="pg-step-item-body">
                              <div className="pg-step-item-title">
                                {step.shortTitle}
                              </div>
                              <div className="pg-step-item-feature">
                                {step.atomicFeature}
                              </div>
                            </div>
                            <span
                              className={`pg-step-pill ${
                                isShowcase ? 'pg-step-pill-showcase' : ''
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
        <main className="pg-stage">
          <div className="pg-stage-viewport">
            <ActiveComponent key={`${currentStep.id}-${resetNonce}`} />
          </div>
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
