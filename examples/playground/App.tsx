import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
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
} from 'reddokia/react';
import {
  CodeInspectorDrawer,
  type PlaygroundFramework,
  type PlaygroundLang,
  type StepSourceFiles
} from './components/CodeInspectorDrawer';
import {
  TutorialGuideBanner,
  type CurriculumQuickAction
} from './components/TutorialGuideBanner';
import {
  CURRICULUM_STEPS,
  CURRICULUM_TRACKS,
  type CurriculumStepItem,
  type ExampleCategory
} from './curriculumRegistry';
import { RedDokiaLogo } from '../common/RedDokiaLogo';

type CategoryFilter = 'all' | ExampleCategory;

const PG_LANG_STORAGE_KEY = 'reddokia-pg-lang';
const PG_CODE_WIDTH_STORAGE_KEY = 'reddokia-pg-code-width';
const PG_CODE_DRAWER_DEFAULT_WIDTH = 580;
const PG_CODE_DRAWER_MIN_WIDTH = 360;
const PG_CODE_DRAWER_MAX_WIDTH = 1200;

function clampCodeDrawerWidth(width: number): number {
  const maxByViewport =
    typeof window !== 'undefined'
      ? Math.max(PG_CODE_DRAWER_MIN_WIDTH, Math.min(PG_CODE_DRAWER_MAX_WIDTH, Math.floor(window.innerWidth * 0.62)))
      : PG_CODE_DRAWER_MAX_WIDTH;
  return Math.max(PG_CODE_DRAWER_MIN_WIDTH, Math.min(maxByViewport, Math.round(width)));
}

function getInitialCodeDrawerWidth(): number {
  if (typeof window === 'undefined') return PG_CODE_DRAWER_DEFAULT_WIDTH;
  try {
    const saved = Number(window.localStorage.getItem(PG_CODE_WIDTH_STORAGE_KEY));
    if (Number.isFinite(saved) && saved >= PG_CODE_DRAWER_MIN_WIDTH) {
      return clampCodeDrawerWidth(saved);
    }
  } catch {
    // ignore storage errors
  }
  return clampCodeDrawerWidth(PG_CODE_DRAWER_DEFAULT_WIDTH);
}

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

function getInitialCodeDrawerOpen(): boolean {
  if (typeof window === 'undefined') return true;
  return window.innerWidth >= 1400;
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

function getStepNavTitle(
  step: CurriculumStepItem,
  lang: PlaygroundLang
): string {
  if (lang === 'en') return step.shortTitle;
  const koHead = step.title.ko.split(' — ')[0];
  return koHead || step.title.ko;
}

export function App() {
  const [activeStepId, setActiveStepId] = useState<string>(getStepIdFromHash);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [codeDrawerOpen, setCodeDrawerOpen] = useState<boolean>(
    getInitialCodeDrawerOpen
  );
  const [guideCollapsed, setGuideCollapsed] = useState(false);
  const [telemetryOpen, setTelemetryOpen] = useState(false);
  const [pgLang, setPgLang] = useState<PlaygroundLang>(getInitialLang);
  const [activeFramework, setActiveFramework] =
    useState<PlaygroundFramework>('react');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [resetNonce, setResetNonce] = useState(0);
  const [activeFiles, setActiveFiles] = useState<StepSourceFiles | null>(null);

  const [liveController, setLiveController] =
    useState<RedDokiaController | null>(null);
  const [liveLayoutState, setLiveLayoutState] =
    useState<RedDokiaLayoutState | null>(null);

  const controllerRef = useRef<RedDokiaController | null>(null);
  const resizeCountRef = useRef<number>(0);
  const resizeDomRef = useRef<HTMLSpanElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const codeDrawerWidthRef = useRef<number>(getInitialCodeDrawerWidth());

  const applyCodeDrawerWidth = useCallback((width: number, persist: boolean) => {
    const clamped = clampCodeDrawerWidth(width);
    codeDrawerWidthRef.current = clamped;
    shellRef.current?.style.setProperty('--pg-code-drawer-width', `${clamped}px`);
    if (persist) {
      try {
        window.localStorage.setItem(PG_CODE_WIDTH_STORAGE_KEY, String(clamped));
      } catch {
        // ignore storage errors
      }
    }
  }, []);

  const handleCodeDrawerResizeStart = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const startX = e.clientX;
      const startWidth = codeDrawerWidthRef.current;
      const shellEl = shellRef.current;
      shellEl?.classList.add('pg-shell-resizing');

      const onPointerMove = (moveEvt: PointerEvent) => {
        const deltaX = startX - moveEvt.clientX;
        applyCodeDrawerWidth(startWidth + deltaX, false);
      };

      const onPointerUp = () => {
        shellEl?.classList.remove('pg-shell-resizing');
        applyCodeDrawerWidth(codeDrawerWidthRef.current, true);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
    },
    [applyCodeDrawerWidth]
  );

  const handleCodeDrawerResizeReset = useCallback(() => {
    applyCodeDrawerWidth(PG_CODE_DRAWER_DEFAULT_WIDTH, true);
  }, [applyCodeDrawerWidth]);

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

  const effectiveFramework: PlaygroundFramework =
    currentStep.supportedFrameworks?.includes(activeFramework)
      ? activeFramework
      : 'react';

  const selectStep = useCallback((id: string) => {
    setActiveStepId(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`);
    }
  }, []);

  const goPrev = useCallback(() => {
    const prevIdx =
      (currentIdx - 1 + CURRICULUM_STEPS.length) % CURRICULUM_STEPS.length;
    selectStep(CURRICULUM_STEPS[prevIdx].id);
  }, [currentIdx, selectStep]);

  const goNext = useCallback(() => {
    const nextIdx = (currentIdx + 1) % CURRICULUM_STEPS.length;
    selectStep(CURRICULUM_STEPS[nextIdx].id);
  }, [currentIdx, selectStep]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === 'BracketLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.code === 'BracketRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goPrev, goNext]);

  useEffect(() => {
    if (!codeDrawerOpen) return;
    let cancelled = false;
    setActiveFiles(null);
    currentStep
      .loadFiles(effectiveFramework)
      .then(loaded => {
        if (!cancelled) {
          setActiveFiles(loaded);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setActiveFiles(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [currentStep, codeDrawerOpen, effectiveFramework]);

  useEffect(() => {
    controllerRef.current = null;
    resizeCountRef.current = 0;
    setLiveController(null);
    setLiveLayoutState(null);
    if (resizeDomRef.current) {
      resizeDomRef.current.textContent =
        pgLang === 'ko' ? '대기 중 (Sash 드래그)' : 'Idle (Drag Sash)';
    }
  }, [currentStep.id, resetNonce, effectiveFramework]);

  const handleResetCurrentStep = useCallback(() => {
    try {
      controllerRef.current?.resetLayout();
    } catch {
      // ignore if controller is not mounted
    }
    setResetNonce(n => n + 1);
  }, []);

  const handleBridgeReady = useCallback((ctrl: RedDokiaController) => {
    controllerRef.current = ctrl;
    setLiveController(ctrl);
    setLiveLayoutState(ctrl.getLayoutState());
  }, []);

  const handleBridgeLayoutChange = useCallback((state: RedDokiaLayoutState) => {
    setLiveLayoutState(state);
  }, []);

  const handleBridgeViewResize = useCallback((event: RedDokiaResizeEvent) => {
    resizeCountRef.current += 1;
    const span = resizeDomRef.current;
    if (span) {
      span.textContent = `${event.viewId} → ${Math.round(event.width)}×${Math.round(event.height)}px (#${resizeCountRef.current})`;
    }
  }, []);

  const handleTriggerQuickAction = useCallback(
    (action: CurriculumQuickAction) => {
      const ctrl = controllerRef.current;
      if (!ctrl) return;
      action.run(ctrl);
      setLiveLayoutState(ctrl.getLayoutState());
    },
    []
  );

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
  const activeStepDisplayTitle = getStepNavTitle(currentStep, pgLang);

  const bridgedLocale =
    currentStep.id === 'step29-themes-i18n' ? undefined : pgLang;

  return (
    <div
      ref={shellRef}
      className="pg-shell"
      style={
        {
          '--pg-code-drawer-width': `${codeDrawerWidthRef.current}px`
        } as React.CSSProperties
      }
    >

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
              className="pg-icon-btn"
            >
              {sidebarOpen ? (
                <PanelLeftClose size={16} className="pg-key-icon" />
              ) : (
                <PanelLeftOpen size={16} className="pg-key-icon" />
              )}
            </button>

            <a
              href={import.meta.env.BASE_URL}
              aria-label="RedDokia"
              title={
                pgLang === 'ko'
                  ? 'RedDokia 홈으로 이동'
                  : 'Back to RedDokia Home'
              }
              className="pg-brand"
            >
              <RedDokiaLogo height={22} />
            </a>
          </div>

          <div className="pg-stepper">
            <button
              type="button"
              onClick={goPrev}
              title={
                pgLang === 'ko'
                  ? '이전 예제 (Alt + [)'
                  : 'Previous example (Alt + [)'
              }
              className="pg-stepper-btn"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="pg-stepper-count">
              {currentIdx + 1}/{CURRICULUM_STEPS.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              title={
                pgLang === 'ko'
                  ? '다음 예제 (Alt + ])'
                  : 'Next example (Alt + ])'
              }
              className="pg-stepper-btn"
            >
              <ChevronRight size={14} />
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
            <span className="pg-breadcrumb-track">
              {currentTrack?.title[pgLang]}
            </span>
          </nav>

          <div className="pg-header-center-actions">
            <div
              className="pg-lang-switch"
              role="group"
              aria-label="Playground language"
            >
              <button
                type="button"
                onClick={() => changeLang('ko')}
                className={`pg-lang-btn ${
                  pgLang === 'ko' ? 'pg-lang-btn-active' : ''
                }`}
              >
                KO
              </button>
              <button
                type="button"
                onClick={() => changeLang('en')}
                className={`pg-lang-btn ${
                  pgLang === 'en' ? 'pg-lang-btn-active' : ''
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetCurrentStep}
              title={
                pgLang === 'ko'
                  ? '현재 예제 레이아웃(스토리지 포함)을 초기 상태로 리셋'
                  : 'Reset current example layout (including storage)'
              }
              className="pg-btn"
            >
              <RotateCcw size={14} className="pg-key-icon" />
              <span className="pg-hide-xs">Reset</span>
            </button>
          </div>
        </div>

        <div
          className={`pg-header-drawer-rail ${
            codeDrawerOpen ? '' : 'pg-header-drawer-rail-collapsed'
          }`}
        >
          <button
            type="button"
            onClick={() => setCodeDrawerOpen(v => !v)}
            title={
              pgLang === 'ko'
                ? '예제 소스 코드 열기/닫기'
                : 'Toggle example source code'
            }
            className={`pg-btn ${codeDrawerOpen ? 'pg-btn-active' : ''}`}
          >
            <Code2 size={14} />
            <span>Code</span>
          </button>

          <a
            href={`${import.meta.env.BASE_URL}${
              pgLang === 'ko' ? 'docs/ko/index.html' : 'docs/en/index.html'
            }`}
            target="_blank"
            rel="noopener noreferrer"
            className="pg-btn pg-btn-docs"
          >
            <BookOpen size={14} />
            <span className="pg-hide-sm">Docs</span>
          </a>
        </div>
      </header>

      <div className="pg-body">
        {sidebarOpen && (
          <aside className="pg-sidebar">
            <div className="pg-search-box">
              <div className="pg-search-input-wrap">
                <Search size={16} className="pg-search-icon" />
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
                    className="pg-search-clear"
                  >
                    <X size={14} />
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
                  className={`pg-category-tab ${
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
                  className={`pg-category-tab pg-category-tab-showcase ${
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
                  className={`pg-category-tab pg-category-tab-tutorial ${
                    categoryFilter === 'tutorial' ? 'pg-category-tab-active' : ''
                  }`}
                >
                  <span>Tutorial</span>
                  <span className="pg-category-count">{tutorialTotalCount}</span>
                </button>
              </div>
            </div>

            <div className="pg-sidebar-scroll">

              {showcaseSteps.length > 0 && (
                <section className="pg-nav-section">
                  <div className="pg-nav-section-header pg-nav-section-header-showcase">
                    <Sparkles size={14} />
                    <span>SHOWCASE</span>
                  </div>

                  <div className="pg-step-list">
                    {showcaseSteps.map(step => {
                      const isSelected = step.id === activeStepId;
                      const label = getStepNavTitle(step, pgLang);
                      return (
                        <button
                          key={step.id}
                          type="button"
                          title={step.title[pgLang]}
                          onClick={() => selectStep(step.id)}
                          className={`pg-step-item pg-step-item-showcase ${
                            isSelected ? 'pg-step-item-active' : ''
                          }`}
                        >
                          <span className="pg-step-index pg-step-index-showcase">
                            {getStepBadgeIndex(step)}
                          </span>
                          <span className="pg-step-item-title">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {showcaseSteps.length > 0 && hasTutorialResults && (
                <div className="pg-section-divider" aria-hidden="true" />
              )}

              {hasTutorialResults && (
                <section className="pg-nav-section">
                  <div className="pg-nav-section-header pg-nav-section-header-tutorial">
                    <GraduationCap size={14} />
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
                            <span className="pg-track-title">
                              {track.title[pgLang]}
                            </span>
                          </div>

                          <div className="pg-step-list">
                            {trackSteps.map(step => {
                              const isSelected = step.id === activeStepId;
                              const label = getStepNavTitle(step, pgLang);
                              return (
                                <button
                                  key={step.id}
                                  type="button"
                                  title={step.title[pgLang]}
                                  onClick={() => selectStep(step.id)}
                                  className={`pg-step-item ${
                                    isSelected ? 'pg-step-item-active' : ''
                                  }`}
                                >
                                  <span className="pg-step-index">
                                    {getStepBadgeIndex(step)}
                                  </span>
                                  <span className="pg-step-item-title">
                                    {label}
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

        <main className="pg-stage">
          <TutorialGuideBanner
            category={currentStep.category}
            stepIndexBadge={
              currentStep.category === 'showcase'
                ? currentStep.stepBadge
                : getStepBadgeIndex(currentStep)
            }
            title={currentStep.title}
            summary={currentStep.summary}
            apiTags={currentStep.apiTags}
            quests={currentStep.quests}
            quickActions={currentStep.quickActions}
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
            supportedFrameworks={currentStep.supportedFrameworks}
            activeFramework={effectiveFramework}
            onSelectFramework={setActiveFramework}
          />

          <div className="pg-stage-viewport">
            <Suspense
              fallback={
                <div className="pg-stage-fallback">
                  {pgLang === 'ko'
                    ? '워크벤치 모듈 로딩 중...'
                    : 'Loading workbench module...'}
                </div>
              }
            >
              <ActiveComponent
                key={`${currentStep.id}-${effectiveFramework}-${resetNonce}`}
                framework={effectiveFramework}
                locale={bridgedLocale}
                onReady={handleBridgeReady}
                onLayoutChange={handleBridgeLayoutChange}
                onViewResize={handleBridgeViewResize}
              />
            </Suspense>
          </div>
        </main>

        <CodeInspectorDrawer
          open={codeDrawerOpen}
          onClose={() => setCodeDrawerOpen(false)}
          stepTitle={activeStepDisplayTitle}
          lang={pgLang}
          files={activeFiles}
          framework={effectiveFramework}
          onResizePointerDown={handleCodeDrawerResizeStart}
          onResizeDoubleClick={handleCodeDrawerResizeReset}
        />
      </div>
    </div>
  );
}

export default App;
