import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  History,
  Layers,
  PanelRight,
  SunMoon
} from 'lucide-react';
import { RedDokiaLogo, RedDokiaMark } from '../common/RedDokiaLogo';
import {
  GitHubBrandIcon,
  QUICKSTART_FILES,
  ReactBrandIcon,
  SHARED_LAYOUT_SCHEMA_CODE,
  SvelteBrandIcon,
  VanillaBrandIcon,
  VueBrandIcon,
  getInitialLang,
  getTabLabel,
  highlightLandingCode,
  saveLandingLang,
  type LandingLang,
  type TargetFramework
} from './landingShared';
import './landing-mobile.css';

type MobileCodeView = 'mount' | 'schema';
type ReparentStageMode = 'docked' | 'floating' | 'popout';
type EdgeSlotKey =
  | 'leftTop'
  | 'leftBottom'
  | 'rightTop'
  | 'rightBottom'
  | 'bottomLeft'
  | 'bottomRight';

const REPARENT_MODES: ReparentStageMode[] = ['docked', 'floating', 'popout'];

const EDGE_SLOT_KEYS: EdgeSlotKey[] = [
  'leftTop',
  'leftBottom',
  'rightTop',
  'rightBottom',
  'bottomLeft',
  'bottomRight'
];

const EDGE_SLOT_PRESETS: Array<Record<EdgeSlotKey, boolean>> = [
  {
    leftTop: true,
    leftBottom: false,
    rightTop: true,
    rightBottom: false,
    bottomLeft: true,
    bottomRight: false
  },
  {
    leftTop: true,
    leftBottom: true,
    rightTop: true,
    rightBottom: false,
    bottomLeft: false,
    bottomRight: false
  },
  {
    leftTop: true,
    leftBottom: false,
    rightTop: true,
    rightBottom: true,
    bottomLeft: true,
    bottomRight: true
  },
  {
    leftTop: false,
    leftBottom: true,
    rightTop: false,
    rightBottom: true,
    bottomLeft: true,
    bottomRight: false
  }
];

function stripLeadingBannerComment(code: string): string {
  return code.replace(/^(?:\/\/[^\n]*|<!--[^\n]*-->)\r?\n/, '');
}

const FRAMEWORKS: Array<{
  id: TargetFramework;
  label: string;
  pkg: string;
}> = [
  { id: 'react', label: 'React', pkg: 'reddokia/react' },
  { id: 'vue', label: 'Vue 3', pkg: 'reddokia/vue' },
  { id: 'svelte', label: 'Svelte 5', pkg: 'reddokia/svelte' },
  { id: 'vanilla', label: 'Vanilla', pkg: 'reddokia' }
];

function renderFrameworkIcon(id: TargetFramework) {
  if (id === 'react') return <ReactBrandIcon size={26} />;
  if (id === 'vue') return <VueBrandIcon size={26} />;
  if (id === 'svelte') return <SvelteBrandIcon size={26} />;
  return <VanillaBrandIcon size={26} />;
}

export function MobileLandingApp() {
  const [lang, setLang] = useState<LandingLang>(getInitialLang);
  const [activeFw, setActiveFw] = useState<TargetFramework>('react');
  const [codeView, setCodeView] = useState<MobileCodeView>('mount');
  const [copied, setCopied] = useState(false);

  const [reparentMode, setReparentMode] = useState<ReparentStageMode>('docked');
  const [reparentAuto, setReparentAuto] = useState(true);

  const [edgeSlots, setEdgeSlots] = useState<Record<EdgeSlotKey, boolean>>(
    EDGE_SLOT_PRESETS[0]
  );
  const [edgeAuto, setEdgeAuto] = useState(true);

  useEffect(() => {
    if (!reparentAuto) return;
    const timer = window.setInterval(() => {
      setReparentMode(prev => {
        const nextIdx = (REPARENT_MODES.indexOf(prev) + 1) % REPARENT_MODES.length;
        return REPARENT_MODES[nextIdx];
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reparentAuto]);

  useEffect(() => {
    if (!edgeAuto) return;
    let presetIdx = 0;
    const timer = window.setInterval(() => {
      presetIdx = (presetIdx + 1) % EDGE_SLOT_PRESETS.length;
      setEdgeSlots(EDGE_SLOT_PRESETS[presetIdx]);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [edgeAuto]);

  const selectReparentMode = (mode: ReparentStageMode) => {
    setReparentAuto(false);
    setReparentMode(mode);
  };

  const toggleEdgeSlot = (slot: EdgeSlotKey) => {
    setEdgeAuto(false);
    setEdgeSlots(prev => ({ ...prev, [slot]: !prev[slot] }));
  };

  const baseUrl = import.meta.env.BASE_URL;
  const examplesUrl = `${baseUrl}examples/`;
  const docsLocalePrefix = lang === 'ko' ? 'docs/ko/' : 'docs/en/';
  const docsUrl = `${baseUrl}${docsLocalePrefix}index.html`;

  const switchLang = (next: LandingLang) => {
    setLang(next);
    saveLandingLang(next);
  };

  const activeFwMeta =
    FRAMEWORKS.find(item => item.id === activeFw) ?? FRAMEWORKS[0];
  const rawCode =
    codeView === 'schema'
      ? SHARED_LAYOUT_SCHEMA_CODE
      : QUICKSTART_FILES[activeFw].index;
  const activeCode = stripLeadingBannerComment(rawCode);
  const activeFilename =
    codeView === 'schema' ? 'layoutSchema.ts' : getTabLabel('index', activeFw);

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(activeCode).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="ldm-page">
      <div className="ldm-backdrop" aria-hidden="true" />

      <header className="ldm-header">
        <div className="ldm-container ldm-header-inner">
          <a href={baseUrl} className="ldm-brand" aria-label="RedDokia Home">
            <RedDokiaMark size={24} />
            <RedDokiaLogo height={22} />
          </a>

          <div className="ldm-header-actions">
            <div className="ldm-lang-switch" role="group" aria-label="Language">
              <button
                type="button"
                onClick={() => switchLang('ko')}
                className={`ldm-lang-btn ${lang === 'ko' ? 'is-active' : ''}`}
              >
                KO
              </button>
              <button
                type="button"
                onClick={() => switchLang('en')}
                className={`ldm-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              >
                EN
              </button>
            </div>

            <a
              href="https://github.com/redcamel/RedDokia"
              target="_blank"
              rel="noopener noreferrer"
              className="ldm-github-btn"
              aria-label="GitHub Repository"
            >
              <GitHubBrandIcon size={17} />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="ldm-hero">
          <div className="ldm-container ldm-hero-inner">
            <h1 className="ldm-hero-title">
              The Docking Engine
              <br />
              for Modern Web Apps.
            </h1>

            <p className="ldm-hero-lead">
              {lang === 'ko'
                ? '복잡한 초기 설정 없이 직관적인 레이아웃 선언 몇 줄로 데스크톱급 도킹 워크스페이스를 구축하세요. 패널을 분할하고 외부 모니터로 분리해도 캔버스와 에디터 상태가 그대로 유지됩니다.'
                : 'Build desktop-class dockable workspaces with a few lines of declarative layout code. Split, float, or pop out any panel without losing canvas or editor state.'}
            </p>

            <div className="ldm-cta-row">
              <a href={examplesUrl} className="ldm-btn-primary">
                <span>
                  {lang === 'ko' ? '라이브 튜토리얼 열기' : 'Open Live Tutorials'}
                </span>
                <ArrowRight size={15} />
              </a>
              <a href={docsUrl} className="ldm-btn-secondary">
                <BookOpen size={15} />
                <span>{lang === 'ko' ? '문서 및 API' : 'Documentation'}</span>
              </a>
            </div>

            <div className="ldm-trust-strip" aria-label="Key technical specifications">
              <span><strong>0</strong> Dependencies</span>
              <span className="ldm-sep" aria-hidden="true">·</span>
              <span><strong>~50 kB</strong> gzip</span>
              <span className="ldm-sep" aria-hidden="true">·</span>
              <span><strong>4</strong> Frameworks</span>
            </div>
          </div>
        </section>

        {/* Multi-Framework Quick Switcher & Compact Code */}
        <section className="ldm-section">
          <div className="ldm-container">
            <span className="ldm-eyebrow">DECLARATIVE DX</span>
            <h2 className="ldm-section-title">
              {lang === 'ko'
                ? '직관적인 레이아웃 선언, 평소 쓰던 컴포넌트 그대로'
                : 'Declarative Layouts, Native Components as They Are'}
            </h2>
            <p className="ldm-section-desc">
              {lang === 'ko'
                ? '복잡한 보일러플레이트 없이 레이아웃 구조와 컴포넌트를 선언하기만 하면 도킹·분할·리사이즈가 즉시 동작합니다.'
                : 'Declare your layout structure and plug in your existing React, Vue, Svelte, or Vanilla components—docking, splitting, and resizing work out of the box.'}
            </p>

            <div className="ldm-fw-grid" role="tablist" aria-label="Target Framework">
              {FRAMEWORKS.map(fw => {
                const isActive = activeFw === fw.id;
                return (
                  <button
                    key={fw.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFw(fw.id);
                      setCodeView('mount');
                    }}
                    className={`ldm-fw-btn ${isActive ? 'is-active' : ''}`}
                    aria-label={fw.label}
                  >
                    {renderFrameworkIcon(fw.id)}
                  </button>
                );
              })}
            </div>

            <div className="ldm-code-card">
              <div className="ldm-code-head">
                <div className="ldm-code-tabs">
                  <button
                    type="button"
                    onClick={() => setCodeView('mount')}
                    className={`ldm-code-tab ${codeView === 'mount' ? 'is-active' : ''}`}
                  >
                    {getTabLabel('index', activeFw)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeView('schema')}
                    className={`ldm-code-tab ${codeView === 'schema' ? 'is-active' : ''}`}
                  >
                    layoutSchema.ts
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="ldm-copy-btn"
                  aria-label={`Copy ${activeFilename}`}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? 'Copied' : activeFwMeta.pkg}</span>
                </button>
              </div>
              <pre className="ldm-code-pre">
                <code>{highlightLandingCode(activeCode)}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Core Architecture Highlights with Auto-Animated Visual Stages */}
        <section className="ldm-section">
          <div className="ldm-container">
            <span className="ldm-eyebrow">CORE ARCHITECTURE</span>
            <h2 className="ldm-section-title">
              {lang === 'ko'
                ? '일반 스플릿 뷰를 넘어선 올인원 워크벤치 엔진'
                : 'Engineered Beyond Simple Split Views'}
            </h2>

            <div className="ldm-arch-stack">
              {/* Animated Stage 1: Zero-Unmount Reparenting */}
              <div className="ldm-arch-block">
                <div className="ldm-feature-head">
                  <Layers size={16} className="ldm-feature-icon" />
                  <h3>
                    {lang === 'ko'
                      ? '분할·플로팅·팝아웃 시에도 상태 100% 보존'
                      : 'Zero Unmounts Across Splits, Floats & Pop-Outs'}
                  </h3>
                </div>
                <p className="ldm-arch-desc">
                  {lang === 'ko'
                    ? '탭을 분할하거나 플로팅 창·외부 모니터로 분리해도 컴포넌트가 언마운트되지 않아 WebGPU·Three.js 캔버스와 입력 상태가 그대로 유지됩니다.'
                    : 'Panels never unmount when split, floated, or popped out—keeping WebGPU/Three.js canvases and form inputs alive.'}
                </p>

                <div
                  className="ldm-stage-pills"
                  role="tablist"
                  aria-label="Reparenting preview mode"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={reparentMode === 'docked'}
                    onClick={() => selectReparentMode('docked')}
                    className={`ldm-stage-pill ${
                      reparentMode === 'docked' ? 'is-active' : ''
                    }`}
                  >
                    Docked Grid
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={reparentMode === 'floating'}
                    onClick={() => selectReparentMode('floating')}
                    className={`ldm-stage-pill ${
                      reparentMode === 'floating' ? 'is-active' : ''
                    }`}
                  >
                    Floating Window
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={reparentMode === 'popout'}
                    onClick={() => selectReparentMode('popout')}
                    className={`ldm-stage-pill ${
                      reparentMode === 'popout' ? 'is-active' : ''
                    }`}
                  >
                    OS Pop-out
                  </button>
                </div>

                <div
                  className={`ldm-spotlight-stage ldm-stage-reparent ldm-mode-${reparentMode}`}
                  aria-label="Animated state preservation diagram"
                >
                  <div className="ldm-stage-chrome">
                    <span className="ldm-stage-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ldm-stage-chrome-label">
                      RedDokia Host Window
                    </span>
                    <span className="ldm-stage-ok-badge">
                      <Check size={12} />
                      <span>0 Unmounts</span>
                    </span>
                  </div>

                  <div className="ldm-reparent-canvas">
                    <div className="ldm-reparent-main">
                      <div className="ldm-reparent-pane">
                        <span>Explorer</span>
                      </div>
                      <div className="ldm-reparent-pane ldm-reparent-pane-slot">
                        {reparentMode !== 'docked' ? (
                          <span className="ldm-reparent-placeholder">
                            {lang === 'ko'
                              ? '원위치 슬롯 유지'
                              : 'Origin slot preserved'}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="ldm-reparent-live-node">
                      {reparentMode === 'popout' ? (
                        <div className="ldm-reparent-os-chrome" aria-hidden="true">
                          <span className="ldm-os-dot ldm-os-dot-red" />
                          <span className="ldm-os-dot ldm-os-dot-yellow" />
                          <span className="ldm-os-dot ldm-os-dot-green" />
                          <span className="ldm-os-title">Pop-out Window</span>
                        </div>
                      ) : null}
                      <div className="ldm-reparent-node-head">
                        <span className="ldm-reparent-node-dot" />
                        <strong>3D Viewport</strong>
                        <span className="ldm-reparent-node-tag">
                          {reparentMode === 'docked'
                            ? 'Docked'
                            : reparentMode === 'floating'
                              ? 'Floating'
                              : 'OS Pop-out'}
                        </span>
                      </div>
                      <div className="ldm-reparent-node-body">
                        <div className="ldm-reparent-orb" aria-hidden="true" />
                        <div className="ldm-reparent-metrics">
                          <span>WebGL Context: Alive</span>
                          <span>DOM Mounts: 1</span>
                        </div>
                      </div>
                    </div>

                    {reparentMode === 'popout' ? (
                      <div className="ldm-reparent-bridge" aria-hidden="true">
                        <span>CSS · Theme · Favicon Synced</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Animated Stage 2: 6-Slot EdgeBar Shell */}
              <div className="ldm-arch-block">
                <div className="ldm-feature-head">
                  <PanelRight size={16} className="ldm-feature-icon" />
                  <h3>
                    {lang === 'ko'
                      ? 'JetBrains 스타일 6슬롯 외곽 사이드바'
                      : 'JetBrains-Style 6-Slot EdgeBar Shell'}
                  </h3>
                </div>
                <p className="ldm-arch-desc">
                  {lang === 'ko'
                    ? '좌·우·하단 6개 사이드바 슬롯(leftTop~bottomRight)과 메인 작업 영역(Contents)을 스키마 하나로 구성합니다.'
                    : 'Configure 6 left, right, and bottom sidebar slots around your main Contents area in one schema.'}
                </p>

                <div className="ldm-slot-toggles">
                  {EDGE_SLOT_KEYS.map(slotKey => {
                    const isOpen = edgeSlots[slotKey];
                    return (
                      <button
                        key={slotKey}
                        type="button"
                        onClick={() => toggleEdgeSlot(slotKey)}
                        className={`ldm-slot-toggle ${isOpen ? 'is-on' : ''}`}
                      >
                        <span className="ldm-slot-toggle-dot" />
                        <span>{slotKey}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="ldm-spotlight-stage ldm-stage-edgebar"
                  aria-label="Animated 6-slot EdgeBar layout diagram"
                >
                  <div className="ldm-stage-chrome">
                    <span className="ldm-stage-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ldm-stage-chrome-label">
                      layoutSchema.ts — 6 Perimeter Slots
                    </span>
                  </div>

                  <div className="ldm-edge-ide">
                    <div className="ldm-edge-rail ldm-edge-rail-left">
                      <div className="ldm-edge-rail-group">
                        <button
                          type="button"
                          onClick={() => toggleEdgeSlot('leftTop')}
                          className={`ldm-edge-rail-btn ${
                            edgeSlots.leftTop ? 'is-on' : ''
                          }`}
                          title="Toggle leftTop"
                        >
                          LT
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleEdgeSlot('leftBottom')}
                          className={`ldm-edge-rail-btn ${
                            edgeSlots.leftBottom ? 'is-on' : ''
                          }`}
                          title="Toggle leftBottom"
                        >
                          LB
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleEdgeSlot('bottomLeft')}
                        className={`ldm-edge-rail-btn ${
                          edgeSlots.bottomLeft ? 'is-on' : ''
                        }`}
                        title="Toggle bottomLeft"
                      >
                        BL
                      </button>
                    </div>

                    <div className="ldm-edge-body">
                      <div className="ldm-edge-middle">
                        {(edgeSlots.leftTop || edgeSlots.leftBottom) && (
                          <div className="ldm-edge-drawer ldm-edge-drawer-side">
                            {edgeSlots.leftTop && (
                              <div className="ldm-edge-slot-box">leftTop</div>
                            )}
                            {edgeSlots.leftBottom && (
                              <div className="ldm-edge-slot-box">leftBottom</div>
                            )}
                          </div>
                        )}

                        <div className="ldm-edge-center">
                          <span className="ldm-edge-center-badge">
                            Protected Center
                          </span>
                          <strong>Contents Stage</strong>
                        </div>

                        {(edgeSlots.rightTop || edgeSlots.rightBottom) && (
                          <div className="ldm-edge-drawer ldm-edge-drawer-side">
                            {edgeSlots.rightTop && (
                              <div className="ldm-edge-slot-box">rightTop</div>
                            )}
                            {edgeSlots.rightBottom && (
                              <div className="ldm-edge-slot-box">rightBottom</div>
                            )}
                          </div>
                        )}
                      </div>

                      {(edgeSlots.bottomLeft || edgeSlots.bottomRight) && (
                        <div className="ldm-edge-drawer ldm-edge-drawer-bottom">
                          {edgeSlots.bottomLeft && (
                            <div className="ldm-edge-slot-box">bottomLeft</div>
                          )}
                          {edgeSlots.bottomRight && (
                            <div className="ldm-edge-slot-box">bottomRight</div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="ldm-edge-rail ldm-edge-rail-right">
                      <div className="ldm-edge-rail-group">
                        <button
                          type="button"
                          onClick={() => toggleEdgeSlot('rightTop')}
                          className={`ldm-edge-rail-btn ${
                            edgeSlots.rightTop ? 'is-on' : ''
                          }`}
                          title="Toggle rightTop"
                        >
                          RT
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleEdgeSlot('rightBottom')}
                          className={`ldm-edge-rail-btn ${
                            edgeSlots.rightBottom ? 'is-on' : ''
                          }`}
                          title="Toggle rightBottom"
                        >
                          RB
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleEdgeSlot('bottomRight')}
                        className={`ldm-edge-rail-btn ${
                          edgeSlots.bottomRight ? 'is-on' : ''
                        }`}
                        title="Toggle bottomRight"
                      >
                        BR
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="ldm-feature-list">
              <div className="ldm-feature-item">
                <div className="ldm-feature-head">
                  <ExternalLink size={16} className="ldm-feature-icon" />
                  <h3>
                    {lang === 'ko'
                      ? '별도 설정 없는 OS 팝아웃'
                      : 'Zero-Config OS Pop-Outs'}
                  </h3>
                </div>
                <p>
                  {lang === 'ko'
                    ? '별도 HTML 설정 없이 스타일·테마가 자동 동기화되며, 창을 닫으면 원래 자리로 돌아옵니다.'
                    : 'Styles, themes, and favicons sync automatically, and closing the window safely re-docks the panel.'}
                </p>
              </div>

              <div className="ldm-feature-item">
                <div className="ldm-feature-head">
                  <History size={16} className="ldm-feature-icon" />
                  <h3>
                    {lang === 'ko'
                      ? '자동 저장 · JSON 스냅샷 · 실시간 리사이즈 감지'
                      : 'Persistence & Live Resize Detection'}
                  </h3>
                </div>
                <p>
                  {lang === 'ko'
                    ? '로컬 자동 저장(storageKey), JSON 레이아웃 저장·복원, 실시간 리사이즈 콜백(onViewResize)을 지원합니다.'
                    : 'Built-in localStorage auto-save (storageKey), JSON layout backup/restore, and live resize callbacks (onViewResize).'}
                </p>
              </div>

              <div className="ldm-feature-item">
                <div className="ldm-feature-head">
                  <SunMoon size={16} className="ldm-feature-icon" />
                  <h3>
                    {lang === 'ko'
                      ? '테마 토큰 · 다국어 · Strict CSP'
                      : 'Theme Tokens, i18n & Strict CSP'}
                  </h3>
                </div>
                <p>
                  {lang === 'ko'
                    ? '다크·라이트 커스텀 테마, 다국어(ko/en/ja) 전환, Strict CSP 보안 설정을 기본 내장합니다.'
                    : 'Custom dark/light themes, built-in localization (en/ko/ja), and Strict CSP support out of the box.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 20-Step Curriculum Overview */}
        <section className="ldm-section">
          <div className="ldm-container">
            <span className="ldm-eyebrow">LIVE TUTORIALS</span>
            <h2 className="ldm-section-title">
              {lang === 'ko'
                ? '20단계 실전 가이드 & 쇼케이스'
                : '20-Step Interactive Curriculum'}
            </h2>
            <p className="ldm-section-desc">
              {lang === 'ko'
                ? '기초 레이아웃부터 외부 드래그·실전 쇼케이스까지, 22개 라이브 예제와 프레임워크별 소스를 바로 확인해 보세요.'
                : 'Explore 22 interactive examples—from basic splits to external drag-and-drop and full showcases—with live React, Vue 3, Svelte 5, and Vanilla TS code.'}
            </p>

            <div className="ldm-track-list">
              <a href={`${examplesUrl}#quickstart`} className="ldm-track-row">
                <span className="ldm-track-tag">TRACK 1</span>
                <strong className="ldm-track-title">
                  {lang === 'ko' ? '코어 레이아웃 & 크기 제약 (STEP 01–06)' : 'Core Layout & Size Constraints (01–06)'}
                </strong>
                <ArrowRight size={14} className="ldm-track-arrow" />
              </a>
              <a href={`${examplesUrl}#edgebar-sidebars`} className="ldm-track-row">
                <span className="ldm-track-tag">TRACK 2</span>
                <strong className="ldm-track-title">
                  {lang === 'ko' ? '워크벤치 쉘 & 플로팅·팝아웃 (STEP 07–09)' : 'Workbench Shell & Pop-Out (07–09)'}
                </strong>
                <ArrowRight size={14} className="ldm-track-arrow" />
              </a>
              <a href={`${examplesUrl}#group-header-actions`} className="ldm-track-row">
                <span className="ldm-track-tag">TRACK 3</span>
                <strong className="ldm-track-title">
                  {lang === 'ko' ? '탭 & 그룹 인터랙션 (STEP 10–13)' : 'Tab & Group Interactions (10–13)'}
                </strong>
                <ArrowRight size={14} className="ldm-track-arrow" />
              </a>
              <a href={`${examplesUrl}#themes-and-tokens`} className="ldm-track-row">
                <span className="ldm-track-tag">TRACK 4</span>
                <strong className="ldm-track-title">
                  {lang === 'ko' ? '테마 · 다국어 & 영속성 (STEP 14–16)' : 'Theming, i18n & Persistence (14–16)'}
                </strong>
                <ArrowRight size={14} className="ldm-track-arrow" />
              </a>
              <a href={`${examplesUrl}#view-resize-and-geometry`} className="ldm-track-row">
                <span className="ldm-track-tag">TRACK 5</span>
                <strong className="ldm-track-title">
                  {lang === 'ko' ? '외부 리사이즈 · 제어 & DnD (STEP 17–20)' : 'Resize, Control & DnD (17–20)'}
                </strong>
                <ArrowRight size={14} className="ldm-track-arrow" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="ldm-footer">
        <div className="ldm-container ldm-footer-inner">
          <div className="ldm-footer-brand">
            <a href={baseUrl} className="ldm-brand" aria-label="RedDokia">
              <RedDokiaMark size={18} />
              <RedDokiaLogo height={18} />
            </a>
            <span className="ldm-sep" aria-hidden="true">·</span>
            <span>
              © 2026-present{' '}
              <a
                href="https://github.com/redcamel"
                target="_blank"
                rel="noopener noreferrer"
                className="ldm-footer-author"
              >
                RedCamel
              </a>
            </span>
          </div>
          <a
            href="https://github.com/redcamel/RedDokia"
            target="_blank"
            rel="noopener noreferrer"
            className="ldm-footer-github"
            aria-label="GitHub Repository"
          >
            <GitHubBrandIcon size={16} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default MobileLandingApp;
