import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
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
  type CurriculumStepItem,
  type ExampleCategory
} from './curriculumRegistry';

type CategoryFilter = 'all' | ExampleCategory;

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
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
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
    return CURRICULUM_STEPS.filter(s => {
      if (categoryFilter !== 'all' && s.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        s.shortTitle.toLowerCase().includes(q) ||
        s.fullTitle.toLowerCase().includes(q) ||
        s.atomicFeature.toLowerCase().includes(q) ||
        s.stepBadge.toLowerCase().includes(q) ||
        s.specBadge.toLowerCase().includes(q) ||
        s.folderPath.toLowerCase().includes(q) ||
        s.keywords.some(k => k.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, categoryFilter]);

  const showcaseSteps = useMemo(
    () => filteredSteps.filter(s => s.category === 'showcase'),
    [filteredSteps]
  );

  const tutorialTracks = useMemo(
    () => CURRICULUM_TRACKS.filter(t => t.category === 'tutorial'),
    []
  );

  const hasTutorialResults = useMemo(
    () => filteredSteps.some(s => s.category === 'tutorial'),
    [filteredSteps]
  );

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
            <span
              className={`pg-badge-category ${
                currentStep.category === 'showcase'
                  ? 'pg-badge-category-showcase'
                  : 'pg-badge-category-tutorial'
              }`}
            >
              {currentStep.category === 'showcase' ? (
                <>
                  <Sparkles className="w-3 h-3" />
                  <span>SHOWCASE</span>
                </>
              ) : (
                <>
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>TUTORIAL</span>
                </>
              )}
            </span>
            <span className="pg-badge-step">{currentStep.stepBadge}</span>
            <span className="pg-badge-spec hidden md:inline-flex">
              <Cpu className="w-3.5 h-3.5" />
              <span>{currentStep.specBadge}</span>
            </span>
            <span className="pg-step-title">{currentStep.fullTitle}</span>
            <span className="pg-badge-feature">{currentStep.folderPath}</span>
          </div>
        </div>

        <div className="pg-header-right">
          {/* Reset Current Step */}
          <button
            type="button"
            onClick={() => setResetNonce(n => n + 1)}
            title="현재 예제 인스턴스를 초기 상태로 즉시 리셋"
            className="pg-btn cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#E5A00D]" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {/* Toggle Source Code Inspector Drawer */}
          <button
            type="button"
            onClick={() => setCodeDrawerOpen(v => !v)}
            title="현재 예제의 layoutSchema.ts / viewsSchema.ts / panels.tsx / index.tsx 소스 코드 열기/닫기"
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
              title="이전 예제"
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
              title="다음 예제"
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
            {/* Search Input & Category Filter Tabs */}
            <div className="pg-search-box">
              <div className="pg-search-input-wrap">
                <Search className="w-4 h-4 pg-search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="예제 검색 (preview, drawer, float...)"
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

              {/* Category Filter Segmented Control: All / Showcase / Tutorial */}
              <div className="pg-category-tabs" role="tablist" aria-label="예제 카테고리 필터">
                <button
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === 'all'}
                  onClick={() => setCategoryFilter('all')}
                  className={`pg-category-tab cursor-pointer ${
                    categoryFilter === 'all' ? 'pg-category-tab-active' : ''
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>All</span>
                  <span className="pg-category-count">24</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === 'showcase'}
                  onClick={() => setCategoryFilter('showcase')}
                  className={`pg-category-tab pg-category-tab-showcase cursor-pointer ${
                    categoryFilter === 'showcase' ? 'pg-category-tab-active' : ''
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Showcase</span>
                  <span className="pg-category-count">2</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === 'tutorial'}
                  onClick={() => setCategoryFilter('tutorial')}
                  className={`pg-category-tab pg-category-tab-tutorial cursor-pointer ${
                    categoryFilter === 'tutorial' ? 'pg-category-tab-active' : ''
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Tutorial</span>
                  <span className="pg-category-count">22</span>
                </button>
              </div>
            </div>

            {/* Categorized Showcase & Tutorial List */}
            <div className="pg-sidebar-scroll">
              {/* SECTION 1: SHOWCASE (examples/showcase/*) */}
              {showcaseSteps.length > 0 && (
                <section className="pg-section-showcase">
                  <div className="pg-section-banner pg-section-banner-showcase">
                    <div className="pg-section-banner-top">
                      <span className="pg-section-kicker pg-section-kicker-showcase">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>SHOWCASE</span>
                      </span>
                      <span className="pg-section-path">examples/showcase/*</span>
                    </div>
                    <div className="pg-section-desc">
                      실전 프로덕션 통합 데모 · WebGPU 3D 스튜디오 & AI IDE
                    </div>
                  </div>

                  <div className="pg-step-list">
                    {showcaseSteps.map(step => {
                      const isSelected = step.id === activeStepId;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => selectStep(step.id)}
                          className={`pg-step-item pg-step-item-showcase cursor-pointer ${
                            isSelected ? 'pg-step-item-active' : ''
                          }`}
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
                          <span className="pg-step-pill pg-step-pill-showcase">
                            {step.stepBadge}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Visual Divider between Showcase and Tutorial */}
              {showcaseSteps.length > 0 && hasTutorialResults && (
                <div className="pg-section-divider" aria-hidden="true" />
              )}

              {/* SECTION 2: TUTORIAL (examples/tutorial/*) */}
              {hasTutorialResults && (
                <section className="pg-section-tutorial">
                  <div className="pg-section-banner pg-section-banner-tutorial">
                    <div className="pg-section-banner-top">
                      <span className="pg-section-kicker pg-section-kicker-tutorial">
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span>TUTORIAL</span>
                      </span>
                      <span className="pg-section-path">examples/tutorial/*</span>
                    </div>
                    <div className="pg-section-desc">
                      Step 01 ~ Step 22 단계별 원자 기능 학습 커리큘럼
                    </div>
                  </div>

                  <div className="pg-tutorial-tracks">
                    {tutorialTracks.map(track => {
                      const trackSteps = filteredSteps.filter(
                        s => s.trackId === track.id
                      );
                      if (trackSteps.length === 0) return null;

                      return (
                        <div key={track.id} className="pg-track-group">
                          <div className="pg-track-header">
                            <div className="pg-track-title">{track.title}</div>
                            <div className="pg-track-subtitle">
                              {track.subtitle}
                            </div>
                          </div>

                          <div className="pg-step-list">
                            {trackSteps.map(step => {
                              const isSelected = step.id === activeStepId;
                              return (
                                <button
                                  key={step.id}
                                  type="button"
                                  onClick={() => selectStep(step.id)}
                                  className={`pg-step-item cursor-pointer ${
                                    isSelected ? 'pg-step-item-active' : ''
                                  }`}
                                >
                                  {isSelected && (
                                    <span className="pg-step-indicator" />
                                  )}
                                  <div className="pg-step-item-body">
                                    <div className="pg-step-item-title">
                                      {step.shortTitle}
                                    </div>
                                    <div className="pg-step-item-feature">
                                      {step.atomicFeature}
                                    </div>
                                  </div>
                                  <span className="pg-step-pill">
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
                </section>
              )}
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
          atomicFeature={currentStep.folderPath}
          files={currentStep.files}
        />
      </div>
    </div>
  );
}

export default App;
