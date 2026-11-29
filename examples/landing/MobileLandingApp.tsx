import { useState } from 'react';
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
                ? 'React 18/19 · Vue 3 · Svelte 5 · Vanilla TS 어디서든 단일 스키마로 도킹·플로팅·팝아웃·6슬롯 IDE 쉘을 구축하세요. 패널을 분할하고 옮겨도 캔버스와 에디터 상태가 그대로 유지됩니다.'
                : 'Build docking, floating windows, OS pop-outs, and 6-slot EdgeBars across React, Vue 3, Svelte 5, and Vanilla TS—from a single schema that never unmounts your panels.'}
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

        {/* Lightweight Workbench Preview Card */}
        <section className="ldm-preview-section">
          <div className="ldm-container">
            <div className="ldm-preview-card">
              <div className="ldm-ide-mock" aria-hidden="true">
                <div className="ldm-ide-top">
                  <span className="ldm-ide-logo">RD</span>
                  <span>RedDokia Studio</span>
                  <span className="ldm-ide-pill">0 Unmounts</span>
                </div>
                <div className="ldm-ide-body">
                  <div className="ldm-ide-side">Scene</div>
                  <div className="ldm-ide-stage">
                    <span className="ldm-ide-orb" />
                    <span>Live Stage</span>
                  </div>
                  <div className="ldm-ide-side">Props</div>
                </div>
                <div className="ldm-ide-status">
                  <span>Orb Core · 100%</span>
                  <span>Dark / Light</span>
                </div>
              </div>

              <div className="ldm-preview-copy">
                <span className="ldm-eyebrow">DESKTOP INTERACTIVE DEMO</span>
                <h2 className="ldm-preview-title">
                  {lang === 'ko'
                    ? '데스크톱에서 직접 조작해 보세요'
                    : 'Try the Live Workbench on Desktop'}
                </h2>
                <p className="ldm-preview-desc">
                  {lang === 'ko'
                    ? '드래그 탭 분할, 플로팅 창 분리, 멀티 모니터 OS 팝아웃과 6슬롯 EdgeBar는 데스크톱 브라우저에서 바로 체험할 수 있습니다.'
                    : 'Drag-to-split tabs, floating windows, multi-monitor OS pop-outs, and 6-slot EdgeBars are best experienced on a desktop browser.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Multi-Framework Quick Switcher & Compact Code */}
        <section className="ldm-section">
          <div className="ldm-container">
            <span className="ldm-eyebrow">MULTI-FRAMEWORK</span>
            <h2 className="ldm-section-title">
              {lang === 'ko'
                ? '환경별 초기화 코드 & 단일 스키마'
                : 'Environment Setup & Unified Schemas'}
            </h2>
            <p className="ldm-section-desc">
              {lang === 'ko'
                ? '프레임워크를 선택하면 동일한 layoutSchema.ts에 연결되는 초기화 코드를 확인할 수 있습니다.'
                : 'Pick a framework to inspect how the exact same layoutSchema.ts mounts in each ecosystem.'}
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

        {/* Core Architecture Highlights (Clean Open List) */}
        <section className="ldm-section">
          <div className="ldm-container">
            <span className="ldm-eyebrow">CORE ARCHITECTURE</span>
            <h2 className="ldm-section-title">
              {lang === 'ko'
                ? '일반 스플릿 뷰를 넘어선 올인원 워크벤치 엔진'
                : 'Engineered Beyond Simple Split Views'}
            </h2>

            <div className="ldm-feature-list">
              <div className="ldm-feature-item">
                <div className="ldm-feature-head">
                  <Layers size={16} className="ldm-feature-icon" />
                  <h3>
                    {lang === 'ko'
                      ? '분할·플로팅·팝아웃 시에도 상태 100% 보존'
                      : 'Zero Unmounts Across Splits, Floats & Pop-Outs'}
                  </h3>
                </div>
                <p>
                  {lang === 'ko'
                    ? 'DOM을 파괴하지 않고 리페어런팅(Element.moveBefore 지원)해 WebGPU·Three.js 캔버스와 입력 상태를 그대로 유지합니다.'
                    : 'Persistent host DOM nodes are reparented with Element.moveBefore instead of unmounted, keeping canvases and inputs alive.'}
                </p>
              </div>

              <div className="ldm-feature-item">
                <div className="ldm-feature-head">
                  <PanelRight size={16} className="ldm-feature-icon" />
                  <h3>
                    {lang === 'ko'
                      ? 'JetBrains 스타일 6슬롯 외곽 사이드바'
                      : 'JetBrains-Style 6-Slot EdgeBar Shell'}
                  </h3>
                </div>
                <p>
                  {lang === 'ko'
                    ? '좌·우·하단 6개 외곽 슬롯(leftTop~bottomRight)이 보호된 중앙 Contents 스테이지를 감싸는 선언형 IDE 쉘입니다.'
                    : 'Six declarative perimeter slots (leftTop to bottomRight) wrap a protected center Contents stage.'}
                </p>
              </div>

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
                    ? 'HTML 템플릿 없이 스타일·테마·파비콘을 자동 동기화하며, 창을 닫으면 원위치로 안전하게 복귀합니다.'
                    : 'Styles, themes, and favicons mirror automatically with safe redock when closed—no /popout.html needed.'}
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
                    ? 'storageKey 자동 저장, JSON 스냅샷 백업·복원, 실시간 패널 크기 감지(onViewResize)를 기본 제공합니다.'
                    : 'Built-in storageKey auto-save, JSON snapshot backup/restore, and live panel resize detection (onViewResize).'}
                </p>
              </div>

              <div className="ldm-feature-item">
                <div className="ldm-feature-head">
                  <SunMoon size={16} className="ldm-feature-icon" />
                  <h3>
                    {lang === 'ko'
                      ? '테마 토큰 · 오픈 다국어 · Strict CSP'
                      : 'Theme Tokens, Open i18n & Strict CSP'}
                  </h3>
                </div>
                <p>
                  {lang === 'ko'
                    ? 'CSS 변수 테마 상속, 커스텀 로케일 확장, Strict CSP nonce까지 단일 패키지에 내장합니다.'
                    : 'CSS token inheritance, arbitrary custom locales, and Strict CSP nonce built into one zero-dependency package.'}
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
                ? '기초부터 외부 리사이즈·OS 파일 드롭·풀스펙 쇼케이스까지 5개 트랙(20단계) + 쇼케이스 2종을 제공합니다.'
                : 'Explore 20 progressive steps across 5 tracks plus 2 full showcases with React, Vue 3, Svelte 5, and Vanilla TS source.'}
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
