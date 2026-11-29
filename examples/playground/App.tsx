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
  Sparkles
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
  TutorialGuideBanner
} from './components/TutorialGuideBanner';
import {
  CURRICULUM_STEPS,
  CURRICULUM_TRACKS,
  SHOWCASE_STEPS,
  SHOWCASE_TRACKS,
  TUTORIAL_STEPS,
  type CurriculumCategory,
  type CurriculumStepItem
} from './curriculumRegistry';
import { RedDokiaLogo, RedDokiaMark } from '../common/RedDokiaLogo';
import pkg from '../../package.json';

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
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(PG_LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ko') return saved;
  } catch {
    // ignore storage errors
  }
  const navLang = (
    window.navigator.languages?.[0] ??
    window.navigator.language ??
    ''
  ).toLowerCase();
  return navLang.startsWith('ko') ? 'ko' : 'en';
}

function getInitialCodeDrawerOpen(): boolean {
  if (typeof window === 'undefined') return true;
  return window.innerWidth >= 1400;
}

function getStepIdFromHash(): string {
  if (typeof window === 'undefined') return 'quickstart';
  const hashRaw = window.location.hash.replace(/^#/, '').trim();
  const queryStep = new URLSearchParams(window.location.search).get('step')?.trim() || '';
  const raw = hashRaw || queryStep;
  const normalized = raw.replace(/^step[0-9a-z]+-/, '');
  const found = CURRICULUM_STEPS.find(
    s => s.id === raw || s.id === normalized
  );
  return found ? found.id : 'quickstart';
}

function getStepBadgeIndex(step: CurriculumStepItem): string {
  return step.stepBadge.replace(/^(?:STEP|SHOWCASE)\s+/i, '');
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
  const [codeDrawerOpen, setCodeDrawerOpen] = useState<boolean>(
    getInitialCodeDrawerOpen
  );
  const [guideCollapsed, setGuideCollapsed] = useState(false);
  const [telemetryOpen, setTelemetryOpen] = useState(false);
  const [pgLang, setPgLang] = useState<PlaygroundLang>(getInitialLang);
  const [activeFramework, setActiveFramework] =
    useState<PlaygroundFramework>('react');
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
    const syncStepFromLocation = () => {
      setActiveStepId(getStepIdFromHash());
    };
    window.addEventListener('hashchange', syncStepFromLocation);
    window.addEventListener('popstate', syncStepFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncStepFromLocation);
      window.removeEventListener('popstate', syncStepFromLocation);
    };
  }, []);

  const currentIdx = Math.max(
    0,
    CURRICULUM_STEPS.findIndex(s => s.id === activeStepId)
  );
  const currentStep: CurriculumStepItem =
    CURRICULUM_STEPS[currentIdx] || CURRICULUM_STEPS[0];

  useEffect(() => {
    if (typeof document === 'undefined' || !currentStep) return;
    const stepTitle =
      pgLang === 'ko' ? currentStep.title.ko : currentStep.title.en;
    const stepDesc =
      pgLang === 'ko' ? currentStep.summary.ko : currentStep.summary.en;
    const hasExplicitStepInUrl =
      typeof window !== 'undefined' &&
      (Boolean(window.location.hash.replace(/^#/, '').trim()) ||
        Boolean(new URLSearchParams(window.location.search).get('step')?.trim()));
    if (typeof window !== 'undefined' && window.location.hash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}?step=${currentStep.id}`
      );
    }
    const fullTitle = hasExplicitStepInUrl
      ? `${currentStep.stepBadge} · ${stepTitle} — RedDokia`
      : 'RedDokia — 20-Step Live Tutorials & Showcases';
    const effectiveDesc = hasExplicitStepInUrl
      ? stepDesc
      : 'Explore 20 step-by-step interactive docking tutorials and 2 full workspace showcases across React 18/19, Vue 3, Svelte 5, and Vanilla TypeScript.';
    const canonicalUrl = hasExplicitStepInUrl
      ? `https://redcamel.github.io/RedDokia/examples/?step=${currentStep.id}`
      : 'https://redcamel.github.io/RedDokia/examples/';

    document.title = fullTitle;

    const canonicalEl = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (canonicalEl) {
      canonicalEl.href = canonicalUrl;
    }

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };

    setMeta('meta[name="description"]', effectiveDesc);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', effectiveDesc);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', effectiveDesc);
    if (currentStep.keywords?.length || currentStep.apiTags?.length) {
      setMeta(
        'meta[name="keywords"]',
        [...currentStep.keywords, ...currentStep.apiTags, 'reddokia'].join(', ')
      );
    }
  }, [currentStep, pgLang]);

  const effectiveFramework: PlaygroundFramework =
    currentStep.supportedFrameworks?.includes(activeFramework)
      ? activeFramework
      : 'react';

  const selectStep = useCallback((id: string) => {
    setActiveStepId(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}?step=${id}`
      );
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

  const handleBridgeViewResize = useCallback(
    (events: Readonly<Record<string, RedDokiaResizeEvent>>) => {
      resizeCountRef.current += 1;
      const span = resizeDomRef.current;
      if (span) {
        span.textContent = `${Object.values(events)
          .map(
            (e) => `${e.viewId} ${Math.round(e.width)}×${Math.round(e.height)}px`
          )
          .join(' · ')} (#${resizeCountRef.current})`;
      }
    },
    []
  );

  const currentTrack = useMemo(
    () =>
      [...CURRICULUM_TRACKS, ...SHOWCASE_TRACKS].find(
        t => t.id === currentStep.trackId
      ),
    [currentStep.trackId]
  );

  const [activeCategory, setActiveCategory] = useState<CurriculumCategory>(
    () => currentStep.category
  );

  useEffect(() => {
    setActiveCategory(currentStep.category);
  }, [currentStep.category]);

  const handleSelectCategory = useCallback(
    (category: CurriculumCategory) => {
      setActiveCategory(category);
      if (currentStep.category !== category) {
        const firstStep =
          category === 'showcase' ? SHOWCASE_STEPS[0] : TUTORIAL_STEPS[0];
        if (firstStep) {
          selectStep(firstStep.id);
        }
      }
    },
    [currentStep.category, selectStep]
  );

  const visibleTracks =
    activeCategory === 'showcase' ? SHOWCASE_TRACKS : CURRICULUM_TRACKS;
  const visibleCategorySteps =
    activeCategory === 'showcase' ? SHOWCASE_STEPS : TUTORIAL_STEPS;

  const ActiveComponent = currentStep.Component;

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
        <div className="pg-header-rail">
          <div className="pg-header-brand-wrap">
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
              <RedDokiaMark size={24} />
              <RedDokiaLogo height={24} />
            </a>

            <span className="pg-version-pill">v{pkg.version}</span>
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

          <a
            href="https://github.com/redcamel/RedDokia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository"
            title="GitHub"
            className="pg-icon-btn"
          >
            <svg
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0.3C5.37 0.3 0 5.67 0 12.3c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.57 22.1 24 17.6 24 12.3 24 5.67 18.63 0.3 12 0.3Z" />
            </svg>
          </a>
        </div>
      </header>

      {(() => {
        const currentStepIndex = CURRICULUM_STEPS.findIndex(
          s => s.id === activeStepId
        );
        const prevStep =
          currentStepIndex > 0 ? CURRICULUM_STEPS[currentStepIndex - 1] : null;
        const nextStep =
          currentStepIndex >= 0 && currentStepIndex < CURRICULUM_STEPS.length - 1
            ? CURRICULUM_STEPS[currentStepIndex + 1]
            : null;
        const allTracks = [...CURRICULUM_TRACKS, ...SHOWCASE_TRACKS];
        return (
          <nav
            className="pg-compact-nav"
            aria-label={
              pgLang === 'ko' ? '예제 단계 탐색' : 'Example step navigator'
            }
          >
            <button
              type="button"
              className="pg-compact-nav-btn"
              disabled={!prevStep}
              onClick={() => prevStep && selectStep(prevStep.id)}
              aria-label={pgLang === 'ko' ? '이전 예제' : 'Previous example'}
            >
              <ChevronLeft size={16} />
            </button>

            <select
              className="pg-compact-select"
              value={activeStepId}
              onChange={e => selectStep(e.target.value)}
              aria-label={pgLang === 'ko' ? '예제 선택' : 'Select example'}
            >
              {allTracks.map(track => {
                const trackItems = CURRICULUM_STEPS.filter(
                  s => s.trackId === track.id
                );
                if (trackItems.length === 0) return null;
                return (
                  <optgroup key={track.id} label={track.title[pgLang]}>
                    {trackItems.map(step => (
                      <option key={step.id} value={step.id}>
                        {getStepBadgeIndex(step)} · {getStepNavTitle(step, pgLang)}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>

            <button
              type="button"
              className="pg-compact-nav-btn"
              disabled={!nextStep}
              onClick={() => nextStep && selectStep(nextStep.id)}
              aria-label={pgLang === 'ko' ? '다음 예제' : 'Next example'}
            >
              <ChevronRight size={16} />
            </button>
          </nav>
        );
      })()}

      <div className="pg-body">
        <aside className="pg-sidebar">
            <div className="pg-category-tabs" role="tablist" aria-label="Example categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'tutorial'}
                onClick={() => handleSelectCategory('tutorial')}
                className={`pg-category-tab ${
                  activeCategory === 'tutorial' ? 'pg-category-tab-active' : ''
                }`}
              >
                <GraduationCap size={14} />
                <span>Tutorial ({TUTORIAL_STEPS.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'showcase'}
                onClick={() => handleSelectCategory('showcase')}
                className={`pg-category-tab ${
                  activeCategory === 'showcase' ? 'pg-category-tab-active' : ''
                }`}
              >
                <Sparkles size={14} />
                <span>Showcase ({SHOWCASE_STEPS.length})</span>
              </button>
            </div>

            <div className="pg-sidebar-scroll">
              {visibleCategorySteps.length > 0 && (
                <section className="pg-nav-section">
                  <div className="pg-tutorial-tracks">
                    {visibleTracks.map(track => {
                      const trackSteps = visibleCategorySteps.filter(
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
            <footer className="pg-sidebar-footer">
              <span>
                © 2026-present{' '}
                <a
                  href="https://github.com/redcamel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pg-sidebar-footer-link"
                >
                  RedCamel
                </a>
              </span>
              <a
                href="https://github.com/redcamel/RedDokia"
                target="_blank"
                rel="noopener noreferrer"
                className="pg-sidebar-footer-link"
              >
                GitHub
              </a>
            </footer>
          </aside>

        <main className="pg-stage">
          <TutorialGuideBanner
            stepIndexBadge={
              currentStep.category === 'showcase'
                ? currentStep.stepBadge
                : getStepBadgeIndex(currentStep)
            }
            title={currentStep.title}
            summary={currentStep.summary}
            apiTags={currentStep.apiTags}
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
            onReset={handleResetCurrentStep}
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
                onReady={handleBridgeReady}
                onLayoutChange={handleBridgeLayoutChange}
                onViewResize={handleBridgeViewResize}
              />
            </Suspense>
          </div>
        </main>

        <CodeInspectorDrawer
          open={codeDrawerOpen}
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
