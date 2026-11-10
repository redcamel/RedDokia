import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  GraduationCap,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Search,
  Sparkles,
  X
} from 'lucide-react';
import type {
  RedDokiaController,
  RedDokiaLayoutState,
  RedDokiaResizeEvent
} from 'reddokia';
import {
  CodeInspectorDrawer,
  type PlaygroundLang
} from './components/CodeInspectorDrawer';
import {
  TutorialGuideBanner,
  type CurriculumQuickAction,
  type QuestEvalContext
} from './components/TutorialGuideBanner';
import {
  CURRICULUM_STEPS,
  CURRICULUM_TRACKS,
  type CurriculumStepItem,
  type ExampleCategory
} from './curriculumRegistry';

type CategoryFilter = 'all' | ExampleCategory;

const PG_LANG_STORAGE_KEY = 'reddokia-pg-lang';

function getInitialLang(): PlaygroundLang {
  if (typeof window === 'undefined') return 'ko';
  try {
    const saved = window.localStorage.getItem(PG_LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ko') return saved;
  } catch {
    // ignore storage errors
  }
  return 'ko';
}

function getStepIdFromHash(): string {
  if (typeof window === 'undefined') return 'showcase-webgpu-studio';
  const raw = window.location.hash.replace(/^#/, '').trim();
  const found = CURRICULUM_STEPS.find(s => s.id === raw);
  return found ? found.id : 'showcase-webgpu-studio';
}

function getStepBadgeIndex(step: CurriculumStepItem): string {
  if (step.category === 'showcase') {
    return step.id === 'showcase-webgpu-studio' ? '3D' : 'AI';
  }
  return step.stepBadge.replace(/^STEP\s+/i, '');
}

function serializeTreeTopologySig(node: any): string {
  if (!node) return '';
  if (node.type === 'group') {
    const views = Array.isArray(node.views) ? node.views.join(',') : '';
    return `G(${node.id}:${node.collapsed ? 1 : 0}:${views})`;
  }
  const ch = Array.isArray(node.children)
    ? node.children.map(serializeTreeTopologySig).join('|')
    : '';
  return `S(${node.id}:${node.orientation}:[${ch}])`;
}

export function App() {
  const [activeStepId, setActiveStepId] = useState<string>(getStepIdFromHash);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [codeDrawerOpen, setCodeDrawerOpen] = useState(true);
  const [guideCollapsed, setGuideCollapsed] = useState(false);
  const [telemetryOpen, setTelemetryOpen] = useState(false);
  const [pgLang, setPgLang] = useState<PlaygroundLang>(getInitialLang);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [resetNonce, setResetNonce] = useState(0);

  // Live Workbench Bridge State for External Controls & Auto-Verified Quests
  const [liveController, setLiveController] =
    useState<RedDokiaController | null>(null);
  const [liveLayoutState, setLiveLayoutState] =
    useState<RedDokiaLayoutState | null>(null);
  const [completedQuestIds, setCompletedQuestIds] = useState<Set<string>>(
    () => new Set()
  );

  // Mutable Zero-Allocation Refs for high-frequency events & evaluation context
  const controllerRef = useRef<RedDokiaController | null>(null);
  const layoutStateRef = useRef<RedDokiaLayoutState | null>(null);
  const initialSigRef = useRef<string | null>(null);
  const layoutChangeCountRef = useRef<number>(0);
  const resizeCountRef = useRef<number>(0);
  const triggeredActionsRef = useRef<Set<string>>(new Set());
  const completedQuestIdsRef = useRef<Set<string>>(new Set());
  const resizeDomRef = useRef<HTMLSpanElement | null>(null);

  const changeLang = (next: PlaygroundLang) => {
    setPgLang(next);
    try {
      window.localStorage.setItem(PG_LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const onHashChange = () => {
      setActiveStepId(getStepIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const currentIdx = Math.max(
    0,
    CURRICULUM_STEPS.findIndex(s => s.id === activeStepId)
  );
  const currentStep: CurriculumStepItem =
    CURRICULUM_STEPS[currentIdx] || CURRICULUM_STEPS[0];
  const currentStepRef = useRef<CurriculumStepItem>(currentStep);
  currentStepRef.current = currentStep;

  // Reset bridge tracking whenever step or resetNonce changes
  useEffect(() => {
    controllerRef.current = null;
    layoutStateRef.current = null;
    initialSigRef.current = null;
    layoutChangeCountRef.current = 0;
    resizeCountRef.current = 0;
    triggeredActionsRef.current = new Set();
    completedQuestIdsRef.current = new Set();
    setLiveController(null);
    setLiveLayoutState(null);
    setCompletedQuestIds(new Set());
    if (resizeDomRef.current) {
      resizeDomRef.current.textContent =
        pgLang === 'ko' ? '대기 중 (Sash 드래그)' : 'Idle (Drag Sash)';
    }
  }, [currentStep.id, resetNonce]);

  const evaluateQuests = useCallback(() => {
    const step = currentStepRef.current;
    if (!step.quests.length) return;

    const st = layoutStateRef.current;
    const currentSig = st ? serializeTreeTopologySig(st.rootGrid) : null;
    const ctx: QuestEvalContext = {
      controller: controllerRef.current,
      layoutState: st,
      initialLayoutSig: initialSigRef.current,
      currentLayoutSig: currentSig,
      layoutChangeCount: layoutChangeCountRef.current,
      resizeCount: resizeCountRef.current,
      quickActionIdsTriggered: triggeredActionsRef.current
    };

    let changed = false;
    const nextSet = new Set(completedQuestIdsRef.current);
    for (let i = 0; i < step.quests.length; i++) {
      const q = step.quests[i];
      if (!nextSet.has(q.id) && q.check && q.check(ctx)) {
        nextSet.add(q.id);
        changed = true;
      }
    }

    if (changed) {
      completedQuestIdsRef.current = nextSet;
      setCompletedQuestIds(nextSet);
    }
  }, []);

  const handleBridgeReady = useCallback(
    (ctrl: RedDokiaController) => {
      controllerRef.current = ctrl;
      const st = ctrl.getLayoutState();
      layoutStateRef.current = st;
      if (initialSigRef.current === null) {
        initialSigRef.current = serializeTreeTopologySig(st.rootGrid);
      }
      setLiveController(ctrl);
      setLiveLayoutState(st);
    },
    []
  );

  const handleBridgeLayoutChange = useCallback(
    (state: RedDokiaLayoutState) => {
      if (initialSigRef.current === null) {
        initialSigRef.current = serializeTreeTopologySig(state.rootGrid);
      } else {
        layoutChangeCountRef.current += 1;
      }
      layoutStateRef.current = state;
      setLiveLayoutState(state);
      evaluateQuests();
    },
    [evaluateQuests]
  );

  // Zero-Allocation 120fps resize handler: Direct-DOM write, no per-frame React state updates!
  const handleBridgeViewResize = useCallback(
    (event: RedDokiaResizeEvent) => {
      resizeCountRef.current += 1;
      const span = resizeDomRef.current;
      if (span) {
        span.textContent = `${event.viewId} → ${Math.round(event.width)}×${Math.round(event.height)}px (#${resizeCountRef.current})`;
      }
      if (resizeCountRef.current === 1 || resizeCountRef.current === 3) {
        evaluateQuests();
      }
    },
    [evaluateQuests]
  );

  const handleTriggerQuickAction = useCallback(
    (action: CurriculumQuickAction) => {
      const ctrl = controllerRef.current;
      if (!ctrl) return;
      triggeredActionsRef.current.add(action.id);
      action.run(ctrl);
      const nextSt = ctrl.getLayoutState();
      layoutStateRef.current = nextSt;
      setLiveLayoutState(nextSt);
      evaluateQuests();
    },
    [evaluateQuests]
  );

  const handleToggleQuestManual = useCallback((questId: string) => {
    const nextSet = new Set(completedQuestIdsRef.current);
    if (nextSet.has(questId)) {
      nextSet.delete(questId);
    } else {
      nextSet.add(questId);
    }
    completedQuestIdsRef.current = nextSet;
    setCompletedQuestIds(nextSet);
  }, []);

  const selectStep = (id: string) => {
    setActiveStepId(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const goPrev = () => {
    const prevIdx =
      (currentIdx - 1 + CURRICULUM_STEPS.length) % CURRICULUM_STEPS.length;
    selectStep(CURRICULUM_STEPS[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (currentIdx + 1) % CURRICULUM_STEPS.length;
    selectStep(CURRICULUM_STEPS[nextIdx].id);
  };

  const showcaseTotalCount = useMemo(
    () => CURRICULUM_STEPS.filter(s => s.category === 'showcase').length,
    []
  );
  const tutorialTotalCount = CURRICULUM_STEPS.length - showcaseTotalCount;

  const filteredSteps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CURRICULUM_STEPS.filter(s => {
      if (categoryFilter !== 'all' && s.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        s.shortTitle.toLowerCase().includes(q) ||
        s.title.ko.toLowerCase().includes(q) ||
        s.title.en.toLowerCase().includes(q) ||
        s.stepBadge.toLowerCase().includes(q) ||
        s.folderPath.toLowerCase().includes(q) ||
        s.apiTags.some(t => t.toLowerCase().includes(q)) ||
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

  const currentTrack = useMemo(
    () => CURRICULUM_TRACKS.find(t => t.id === currentStep.trackId),
    [currentStep.trackId]
  );

  const ActiveComponent = currentStep.Component;

  return (
    <div className="pg-shell">
      {/* Top Action Header (Aligned 1:1 with 296px Left Sidebar Grid Line) */}
      <header className="pg-header">
        <div
          className={`pg-header-rail ${
            sidebarOpen ? '' : 'pg-header-rail-collapsed'
          }`}
        >
          <div className="pg-header-brand-wrap">
            <button
              type="button"
              onClick={() => setSidebarOpen(v => !v)}
              title={
                pgLang === 'ko'
                  ? sidebarOpen
                    ? '커리큘럼 사이드바 접기'
                    : '커리큘럼 사이드바 펼치기'
                  : sidebarOpen
                    ? 'Collapse curriculum sidebar'
                    : 'Expand curriculum sidebar'
              }
              className="pg-icon-btn cursor-pointer"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="w-4 h-4 pg-key-icon" />
              ) : (
                <PanelLeftOpen className="w-4 h-4 pg-key-icon" />
              )}
            </button>

            <div className="pg-brand">
              <Sparkles className="w-4 h-4 pg-key-icon" />
              <span>REDDOKIA</span>
            </div>
          </div>

          {/* Unified Prev / Next Stepper Capsule (Flush with Search Box Right Edge) */}
          <div className="pg-stepper">
            <button
              type="button"
              onClick={goPrev}
              title={pgLang === 'ko' ? '이전 예제' : 'Previous example'}
              className="pg-stepper-btn cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="pg-stepper-count">
              {currentIdx + 1}/{CURRICULUM_STEPS.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              title={pgLang === 'ko' ? '다음 예제' : 'Next example'}
              className="pg-stepper-btn cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pg-header-main">
          <nav className="pg-breadcrumb" aria-label="Current example breadcrumb">
            <span
              className={`pg-breadcrumb-cat ${
                currentStep.category === 'showcase'
                  ? 'pg-breadcrumb-cat-showcase'
                  : 'pg-breadcrumb-cat-tutorial'
              }`}
            >
              {currentStep.category === 'showcase' ? 'Showcase' : 'Tutorial'}
            </span>
            <span className="pg-breadcrumb-sep" aria-hidden="true">
              /
            </span>
            {currentStep.category === 'showcase' ? (
              <>
                <span className="pg-step-index pg-step-index-showcase">
                  {getStepBadgeIndex(currentStep)}
                </span>
                <span className="pg-step-title">{currentStep.shortTitle}</span>
              </>
            ) : (
              <span className="pg-breadcrumb-track">{currentTrack?.title}</span>
            )}
          </nav>

          <div className="pg-header-center-actions">
            {/* Bilingual KO | EN Segmented Toggle */}
            <div
              className="pg-lang-switch"
              role="group"
              aria-label="Playground language"
            >
              <button
                type="button"
                onClick={() => changeLang('ko')}
                className={`pg-lang-btn cursor-pointer ${
                  pgLang === 'ko' ? 'pg-lang-btn-active' : ''
                }`}
              >
                KO
              </button>
              <button
                type="button"
                onClick={() => changeLang('en')}
                className={`pg-lang-btn cursor-pointer ${
                  pgLang === 'en' ? 'pg-lang-btn-active' : ''
                }`}
              >
                EN
              </button>
            </div>

            {/* Reset Current Step */}
            <button
              type="button"
              onClick={() => setResetNonce(n => n + 1)}
              title={
                pgLang === 'ko'
                  ? '현재 예제 인스턴스와 미션 상태를 초기 상태로 리셋'
                  : 'Reset current example instance and quest state'
              }
              className="pg-btn cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 pg-key-icon" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        <div
          className={`pg-header-drawer-rail ${
            codeDrawerOpen ? '' : 'pg-header-drawer-rail-collapsed'
          }`}
        >
          {/* Toggle Source Code Inspector Drawer */}
          <button
            type="button"
            onClick={() => setCodeDrawerOpen(v => !v)}
            title={
              pgLang === 'ko'
                ? '100% 단독 실행 가능한 4-File 소스 코드 인스펙터 열기/닫기'
                : 'Toggle standalone 4-File source code inspector'
            }
            className={`pg-btn cursor-pointer ${
              codeDrawerOpen ? 'pg-btn-active' : ''
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code</span>
          </button>

          <a
            href="/docs/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="pg-btn pg-btn-docs cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Docs</span>
          </a>
        </div>
      </header>

      {/* Main Playground Body: Left Curriculum Sidebar + Center Stage + Right Source Code Drawer */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {sidebarOpen && (
          <aside className="pg-sidebar">
            <div className="pg-search-box">
              <div className="pg-search-input-wrap">
                <Search className="w-4 h-4 pg-search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={
                    pgLang === 'ko'
                      ? '검색 (preset, fixed, drawer, popout...)'
                      : 'Search (preset, fixed, drawer, popout...)'
                  }
                  className="pg-search-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    title={pgLang === 'ko' ? '검색어 지우기' : 'Clear search'}
                    className="pg-search-clear cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div
                className="pg-category-tabs"
                role="tablist"
                aria-label="Example category filter"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === 'all'}
                  onClick={() => setCategoryFilter('all')}
                  className={`pg-category-tab cursor-pointer ${
                    categoryFilter === 'all' ? 'pg-category-tab-active' : ''
                  }`}
                >
                  <span>All</span>
                  <span className="pg-category-count">
                    {CURRICULUM_STEPS.length}
                  </span>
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
                  <span>Showcase</span>
                  <span className="pg-category-count">{showcaseTotalCount}</span>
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
                  <span>Tutorial</span>
                  <span className="pg-category-count">{tutorialTotalCount}</span>
                </button>
              </div>
            </div>

            <div className="pg-sidebar-scroll">
              {/* SECTION 1: SHOWCASE */}
              {showcaseSteps.length > 0 && (
                <section className="pg-nav-section">
                  <div className="pg-nav-section-header pg-nav-section-header-showcase">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>SHOWCASE</span>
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
                          <span className="pg-step-index pg-step-index-showcase">
                            {getStepBadgeIndex(step)}
                          </span>
                          <span className="pg-step-item-title">
                            {step.shortTitle}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {showcaseSteps.length > 0 && hasTutorialResults && (
                <div className="pg-section-divider" aria-hidden="true" />
              )}

              {/* SECTION 2: 6-TRACK TUTORIAL CURRICULUM */}
              {hasTutorialResults && (
                <section className="pg-nav-section">
                  <div className="pg-nav-section-header pg-nav-section-header-tutorial">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>TUTORIAL</span>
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
                            <span className="pg-track-title">{track.title}</span>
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
                                  <span className="pg-step-index">
                                    {getStepBadgeIndex(step)}
                                  </span>
                                  <span className="pg-step-item-title">
                                    {step.shortTitle}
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

        {/* Center Workbench Stage (External Guide Banner + Pure Zero-Pollution Sandbox) */}
        <main className="pg-stage">
          {currentStep.category === 'tutorial' && (
            <TutorialGuideBanner
              stepIndexBadge={getStepBadgeIndex(currentStep)}
              title={currentStep.title}
              summary={currentStep.summary}
              apiTags={currentStep.apiTags}
              quests={currentStep.quests}
              quickActions={currentStep.quickActions}
              completedQuestIds={completedQuestIds}
              onToggleQuestManual={handleToggleQuestManual}
              onTriggerQuickAction={handleTriggerQuickAction}
              controllerReady={Boolean(liveController)}
              layoutState={liveLayoutState}
              controller={liveController}
              collapsed={guideCollapsed}
              onToggleCollapsed={() => setGuideCollapsed(v => !v)}
              telemetryOpen={telemetryOpen}
              onToggleTelemetry={() => setTelemetryOpen(v => !v)}
              resizeDomRef={resizeDomRef}
              lang={pgLang}
            />
          )}

          <div className="pg-stage-viewport">
            {currentStep.category === 'tutorial' ? (
              <ActiveComponent
                key={`${currentStep.id}-${resetNonce}`}
                onReady={handleBridgeReady}
                onLayoutChange={handleBridgeLayoutChange}
                onViewResize={handleBridgeViewResize}
              />
            ) : (
              <ActiveComponent key={`${currentStep.id}-${resetNonce}`} />
            )}
          </div>
        </main>

        {/* Right Live Source Code Inspector Drawer */}
        <CodeInspectorDrawer
          open={codeDrawerOpen}
          onClose={() => setCodeDrawerOpen(false)}
          stepTitle={currentStep.shortTitle}
          lang={pgLang}
          files={currentStep.files}
        />
      </div>
    </div>
  );
}

export default App;
