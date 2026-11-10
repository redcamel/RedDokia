import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Layers,
  LayoutGrid,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  SunMoon
} from 'lucide-react';
import {
  RedDokiaGrid,
  type RedDokiaController,
  type RedDokiaLayoutSchema,
  type RedDokiaViewRenderProps,
  type RedDokiaViewSchema
} from 'reddokia';

type LandingLang = 'ko' | 'en';
type QuickStartTabId = 'layoutSchema.ts' | 'viewsSchema.ts' | 'panels.tsx' | 'index.tsx';

const PG_LANG_STORAGE_KEY = 'reddokia-pg-lang';

function getInitialLang(): LandingLang {
  if (typeof window === 'undefined') return 'ko';
  try {
    const saved = window.localStorage.getItem(PG_LANG_STORAGE_KEY);
    if (saved === 'ko' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'ko';
}

// ============================================================================
// Static Module-Level Styles for Live Mini-Workbench Preview (Zero-Allocation)
// ============================================================================

const DEMO_PANEL_ROOT_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  overflow: 'auto',
  backgroundColor: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 12
};

const DEMO_TOOL_ROOT_STYLE: React.CSSProperties = {
  ...DEMO_PANEL_ROOT_STYLE,
  backgroundColor: 'var(--rd-panel-bg)'
};

const DEMO_PILL_STYLE: React.CSSProperties = {
  alignSelf: 'flex-start',
  padding: '3px 9px',
  borderRadius: 6,
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--rd-accent-teal)',
  backgroundColor: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  fontVariantNumeric: 'tabular-nums'
};

const DEMO_TITLE_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 17,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  color: 'var(--rd-text-main)'
};

const DEMO_BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)'
};

const DEMO_CARD_STYLE: React.CSSProperties = {
  padding: 14,
  borderRadius: 8,
  backgroundColor: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: 6
};

const DEMO_METRIC_STYLE: React.CSSProperties = {
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 19,
  fontWeight: 700,
  color: 'var(--rd-accent)',
  fontVariantNumeric: 'tabular-nums'
};

const DEMO_BTN_ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
  marginTop: 2
};

const DEMO_ACTION_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '0 13px',
  borderRadius: 7,
  fontSize: 13,
  fontWeight: 600,
  backgroundColor: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer'
};

const SceneTreePreviewPanel: React.FC<RedDokiaViewRenderProps> = ({
  width,
  height,
  controller
}) => (
  <div style={DEMO_TOOL_ROOT_STYLE}>
    <span style={DEMO_PILL_STYLE}>
      {Math.round(width)} × {Math.round(height)} px
    </span>
    <h3 style={DEMO_TITLE_STYLE}>Scene Hierarchy</h3>
    <p style={DEMO_BODY_STYLE}>
      Drag any tab header across panels to trigger the 5-Zone Dock Compass, or drag a Sash to test 120fps Direct-DOM resizing.
    </p>
    <div style={DEMO_BTN_ROW_STYLE}>
      <button
        type="button"
        style={DEMO_ACTION_BTN_STYLE}
        onClick={() => controller.openView('shader-preview')}
      >
        Focus WGSL Tab
      </button>
    </div>
  </div>
);

const ViewportKeepAlivePanel: React.FC<RedDokiaViewRenderProps> = ({
  width,
  height,
  controller
}) => {
  const mountIdRef = useRef<number>(0);
  const [ticks, setTicks] = useState(1);

  useEffect(() => {
    mountIdRef.current += 1;
    const timer = window.setInterval(() => {
      setTicks(v => v + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div style={DEMO_PANEL_ROOT_STYLE}>
      <div style={DEMO_CARD_STYLE}>
        <span style={DEMO_PILL_STYLE}>
          ZERO-UNMOUNT PORTAL · MOUNT #{mountIdRef.current || 1}
        </span>
        <div style={DEMO_METRIC_STYLE}>
          {Math.round(width)} × {Math.round(height)} px · Uptime {ticks}s
        </div>
        <p style={DEMO_BODY_STYLE}>
          Split, dock, or detach this viewport into a floating window — React state and DOM node identity stay 100% mounted without remounting.
        </p>
      </div>
      <div style={DEMO_BTN_ROW_STYLE}>
        <button
          type="button"
          style={DEMO_ACTION_BTN_STYLE}
          onClick={() => controller.floatView('viewport-main')}
        >
          Float Viewport Window
        </button>
        <button
          type="button"
          style={DEMO_ACTION_BTN_STYLE}
          onClick={() => controller.toggleEdgeSlot('right-top')}
        >
          Toggle Right Inspector
        </button>
      </div>
    </div>
  );
};

const ShaderPreviewPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={DEMO_PANEL_ROOT_STYLE}>
    <span style={DEMO_PILL_STYLE}>WGSL SHADER BUFFER</span>
    <h3 style={DEMO_TITLE_STYLE}>PBRSurface.wgsl</h3>
    <p style={DEMO_BODY_STYLE}>
      Right-click any tab header for Split Right / Split Down, Pinning, Inline Rename, and Floating / Pop-out actions.
    </p>
  </div>
);

const InspectorPreviewPanel: React.FC<RedDokiaViewRenderProps> = ({
  width,
  height
}) => (
  <div style={DEMO_TOOL_ROOT_STYLE}>
    <span style={DEMO_PILL_STYLE}>
      INSPECTOR · {Math.round(width)} × {Math.round(height)} px
    </span>
    <h3 style={DEMO_TITLE_STYLE}>Material Properties</h3>
    <p style={DEMO_BODY_STYLE}>
      Protected CenterStage guarantees the central document workspace never collapses even when surrounding tool panels resize or close.
    </p>
  </div>
);

const LANDING_DEMO_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'ld-left',
      edgeSlot: 'left-top',
      size: 250,
      minWidth: 180,
      views: ['scene-tree']
    },
    {
      id: 'ld-center',
      centerStage: true,
      size: 620,
      views: ['viewport-main', 'shader-preview']
    },
    {
      id: 'ld-right',
      edgeSlot: 'right-top',
      size: 270,
      minWidth: 190,
      views: ['inspector-prop']
    }
  ]
};

const LANDING_DEMO_VIEWS: RedDokiaViewSchema[] = [
  {
    id: 'scene-tree',
    title: 'Hierarchy',
    icon: 'ListTree',
    component: SceneTreePreviewPanel
  },
  {
    id: 'viewport-main',
    title: '3D Viewport',
    icon: 'Frame',
    badge: 'LIVE',
    component: ViewportKeepAlivePanel
  },
  {
    id: 'shader-preview',
    title: 'PBRSurface.wgsl',
    icon: 'Code2',
    component: ShaderPreviewPanel
  },
  {
    id: 'inspector-prop',
    title: 'Inspector',
    icon: 'Sliders',
    component: InspectorPreviewPanel
  }
];

const QUICKSTART_FILES: Record<QuickStartTabId, string> = {
  'layoutSchema.ts': `import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 250, views: ['hierarchy'] },
    { centerStage: true, size: 700, views: ['viewport', 'shader'] },
    { edgeSlot: 'right-top', size: 280, views: ['inspector'] }
  ]
};`,
  'viewsSchema.ts': `import type { RedDokiaViewSchema } from 'reddokia';
import { HierarchyPanel, ViewportPanel, ShaderPanel, InspectorPanel } from './panels';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: 'Code2', component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', component: InspectorPanel }
];`,
  'panels.tsx': `import type React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const HierarchyPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Hierarchy</div>;
export const ViewportPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div>Viewport ({Math.round(width)} × {Math.round(height)} px)</div>
);
export const ShaderPanel: React.FC<RedDokiaViewRenderProps> = () => <div>WGSL Editor</div>;
export const InspectorPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Inspector</div>;`,
  'index.tsx': `// Core .rd-* styles are auto-injected on import — zero CSS boilerplate required.
import { RedDokiaWorkbench } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function StudioApp() {
  return (
    <RedDokiaWorkbench
      title="RedDokia Studio"
      storageKey="studio-layout-v1"
      views={viewsSchema}
      defaultLayout={layoutSchema}
    />
  );
}`
};

const QUICKSTART_TAB_IDS: QuickStartTabId[] = [
  'layoutSchema.ts',
  'viewsSchema.ts',
  'panels.tsx',
  'index.tsx'
];

export function LandingApp() {
  const [lang, setLang] = useState<LandingLang>(getInitialLang);
  const [demoTheme, setDemoTheme] = useState<'dark' | 'light'>('dark');
  const [activeCodeTab, setActiveCodeTab] =
    useState<QuickStartTabId>('layoutSchema.ts');
  const [copied, setCopied] = useState(false);
  const demoCtrlRef = useRef<RedDokiaController | null>(null);

  const baseUrl = import.meta.env.BASE_URL;
  const examplesUrl = `${baseUrl}examples/`;
  const docsUrl = `${baseUrl}docs/index.html`;
  const apiDocsUrl = `${baseUrl}docs/api/index.html`;

  const switchLang = (next: LandingLang) => {
    setLang(next);
    try {
      window.localStorage.setItem(PG_LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleDemoTheme = () => {
    const next = demoTheme === 'dark' ? 'light' : 'dark';
    setDemoTheme(next);
    demoCtrlRef.current?.setTheme(next);
  };

  const handleCopyCode = () => {
    const code = QUICKSTART_FILES[activeCodeTab];
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <div className="ld-page">
      {/* 1. Sticky Glass Global Header */}
      <header className="ld-header">
        <div className="ld-container ld-header-inner">
          <div className="ld-brand-group">
            <a href={baseUrl} className="ld-brand">
              <Sparkles size={18} className="ld-key-icon" />
              <span>RedDokia</span>
            </a>
            <span className="ld-version-pill">v1.0</span>
          </div>

          <nav className="ld-nav" aria-label="Global navigation">
            <a href={examplesUrl} className="ld-nav-link">
              <Play size={14} className="ld-key-icon" />
              <span>Examples</span>
            </a>
            <a href={docsUrl} className="ld-nav-link">
              <BookOpen size={14} />
              <span>Docs</span>
            </a>
            <a href={apiDocsUrl} className="ld-nav-link">
              <Code2 size={14} />
              <span>API</span>
            </a>

            <div className="ld-lang-switch" role="group" aria-label="Language">
              <button
                type="button"
                onClick={() => switchLang('ko')}
                className={`ld-lang-btn ${
                  lang === 'ko' ? 'ld-lang-btn-active' : ''
                }`}
              >
                KO
              </button>
              <button
                type="button"
                onClick={() => switchLang('en')}
                className={`ld-lang-btn ${
                  lang === 'en' ? 'ld-lang-btn-active' : ''
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="https://github.com/redcamel/RedDokia"
              target="_blank"
              rel="noopener noreferrer"
              className="ld-github-btn"
            >
              <span>GitHub</span>
              <ExternalLink size={13} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* 2. Hero Section */}
        <section className="ld-hero">
          <div className="ld-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="ld-eyebrow">
              <Sparkles size={13} />
              <span>ZERO-UNMOUNT · 120FPS DIRECT-DOM · ZERO-CONFIG CSS</span>
            </div>

            <h1 className="ld-hero-title">
              {lang === 'ko'
                ? 'WebGPU 3D 스튜디오와 차세대 웹 IDE를 위한 초고성능 도킹 레이아웃 엔진'
                : 'High-Performance Docking Layout Engine for WebGPU Studios & Web IDEs'}
            </h1>

            <p className="ld-hero-lead">
              {lang === 'ko'
                ? '분할·도킹·플로팅·멀티 모니터 팝아웃 전환 중에도 캔버스와 에디터 인스턴스를 언마운트하지 않으며, 정적 버퍼 기반 120fps 리사이징과 외부 스타일 오염 없는 순수 스코프 CSS를 기본 내장합니다.'
                : 'Preserve stateful WebGPU canvases and editors across splits, floating windows, and multi-monitor pop-outs with Zero-Unmount portals, 120fps Direct-DOM geometry solving, and zero-config scoped CSS.'}
            </p>

            <div className="ld-cta-row">
              <a href={examplesUrl} className="ld-btn-primary">
                <span>
                  {lang === 'ko'
                    ? '라이브 예제 플레이그라운드 (32종)'
                    : 'Explore 32 Live Examples'}
                </span>
                <ArrowRight size={16} />
              </a>
              <a href={docsUrl} className="ld-btn-secondary">
                <BookOpen size={16} />
                <span>
                  {lang === 'ko'
                    ? '아키텍처 가이드 & API 문서'
                    : 'Documentation & API'}
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 3. Live Interactive Mini-Workbench Preview */}
        <section className="ld-preview-section">
          <div className="ld-container">
            <div className="ld-preview-shell">
              <div className="ld-preview-toolbar">
                <div className="ld-preview-toolbar-left">
                  <span className="ld-live-dot" aria-hidden="true" />
                  <span className="ld-preview-caption">
                    {lang === 'ko'
                      ? '실시간 인터랙티브 워크벤치 프리뷰'
                      : 'Live Interactive Workbench Sandbox'}
                  </span>
                  <span className="ld-preview-hint">
                    {lang === 'ko'
                      ? '— 지금 바로 탭을 드래그하거나 경계선(Sash) 크기를 조절해 보세요'
                      : '— Drag tabs or resize sashes directly below'}
                  </span>
                </div>

                <div className="ld-preview-toolbar-right">
                  <button
                    type="button"
                    onClick={toggleDemoTheme}
                    className="ld-mini-btn"
                  >
                    <SunMoon size={13} />
                    <span>{demoTheme === 'dark' ? 'Light' : 'Dark'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => demoCtrlRef.current?.resetLayout()}
                    className="ld-mini-btn"
                  >
                    <RotateCcw size={13} />
                    <span>Reset</span>
                  </button>
                  <a href={examplesUrl} className="ld-mini-btn ld-mini-btn-accent">
                    <span>
                      {lang === 'ko' ? '전체 플레이그라운드 열기' : 'Full Playground'}
                    </span>
                    <ArrowRight size={13} />
                  </a>
                </div>
              </div>

              <div className="ld-preview-canvas">
                <RedDokiaGrid
                  ref={demoCtrlRef}
                  locale={lang}
                  defaultThemeId={demoTheme}
                  views={LANDING_DEMO_VIEWS}
                  defaultLayout={LANDING_DEMO_LAYOUT}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Flagship Showcases & Curriculum Direct Launchers */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-section-head">
              <h2 className="ld-section-title">
                {lang === 'ko'
                  ? '플래그십 쇼케이스 & 30단계 인터랙티브 커리큘럼'
                  : 'Flagship Showcases & 30-Step Interactive Curriculum'}
              </h2>
              <p className="ld-section-desc">
                {lang === 'ko'
                  ? '실전 프로덕션 워크벤치 데모와 기능별 단독 실행 가능한 4-File 소스 코드를 브라우저에서 즉시 검증할 수 있습니다.'
                  : 'Inspect standalone 4-File source code alongside live quests and real-time layout telemetry.'}
              </p>
            </div>

            <div className="ld-grid-3">
              <a
                href={`${examplesUrl}#showcase-webgpu-studio`}
                className="ld-card ld-card-link"
              >
                <div className="ld-card-top">
                  <span className="ld-card-badge">SHOWCASE · 3D</span>
                  <ArrowRight size={16} className="ld-key-icon" />
                </div>
                <h3 className="ld-card-title">
                  {lang === 'ko'
                    ? 'WebGPU 3D 엔진 & WGSL 셰이더 스튜디오'
                    : 'WebGPU 3D Engine & WGSL Studio'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '60fps 실시간 3D 뷰포트, Zero-Unmount 플로팅 분리, Slide-Over 하단 에셋 드로어, 동적 WGSL 탭 생성을 통합한 스튜디오 데모입니다.'
                    : 'Production 3D tool layout featuring a live 60fps canvas, Zero-Unmount floating detach, Slide-Over asset drawer, and dynamic WGSL tabs.'}
                </p>
                <span className="ld-card-cta">
                  <span>{lang === 'ko' ? '데모 실행하기' : 'Launch Showcase'}</span>
                  <ArrowRight size={14} />
                </span>
              </a>

              <a
                href={`${examplesUrl}#showcase-ai-ide`}
                className="ld-card ld-card-link"
              >
                <div className="ld-card-top">
                  <span className="ld-card-badge">SHOWCASE · IDE</span>
                  <ArrowRight size={16} className="ld-key-icon" />
                </div>
                <h3 className="ld-card-title">
                  {lang === 'ko'
                    ? '차세대 AI 코드 IDE 워크벤치'
                    : 'Next-Gen AI Code IDE Workbench'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '이탤릭 프리뷰 탭 자동 승격, 미저장 Dirty 상태 추적, 우측 AI 코파일럿 드로어, 30단계 타임머신 Undo/Redo를 시연합니다.'
                    : 'Full IDE workflow with italic preview tab promotion, dirty state tracking, Slide-Over AI Copilot drawer, and 30-step layout Undo/Redo.'}
                </p>
                <span className="ld-card-cta">
                  <span>{lang === 'ko' ? '데모 실행하기' : 'Launch Showcase'}</span>
                  <ArrowRight size={14} />
                </span>
              </a>

              <a
                href={`${examplesUrl}#step01-quickstart`}
                className="ld-card ld-card-link"
              >
                <div className="ld-card-top">
                  <span className="ld-card-badge">6 TRACKS · 30 STEPS</span>
                  <ArrowRight size={16} className="ld-key-icon" />
                </div>
                <h3 className="ld-card-title">
                  {lang === 'ko'
                    ? '단계별 마이크로 기능 튜토리얼'
                    : 'Step-by-Step Micro Tutorials'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '기초 분할부터 2D 코너 리사이즈, 탭 닫기 가드, OS 브라우저 팝아웃 포털, JSON 직렬화까지 한 번에 하나씩 학습합니다.'
                    : 'Master every API from basic splits and 2D corner sashes to close guards, native OS pop-out windows, and JSON snapshots.'}
                </p>
                <span className="ld-card-cta">
                  <span>{lang === 'ko' ? 'Step 01부터 시작' : 'Start Step 01'}</span>
                  <ArrowRight size={14} />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 5. 4 Core Architecture Pillars */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-section-head">
              <h2 className="ld-section-title">
                {lang === 'ko' ? '핵심 엔진 아키텍처' : 'Core Engine Architecture'}
              </h2>
              <p className="ld-section-desc">
                {lang === 'ko'
                  ? '무거운 그래픽스 뷰포트와 대규모 도구 패널을 다루기 위해 밑바닥부터 설계된 4가지 불변 원칙입니다.'
                  : 'Engineered from the ground up for stateful graphics viewports and dense developer toolchains.'}
              </p>
            </div>

            <div className="ld-grid-4">
              <div className="ld-card">
                <div className="ld-icon-box">
                  <Layers size={18} />
                </div>
                <h3 className="ld-card-title">Zero-Unmount Portals</h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '트리 깊이가 바뀌거나 플로팅·팝아웃 창으로 이동해도 영구 호스트 DOM과 React 인스턴스가 절대 언마운트되지 않습니다.'
                    : 'Persistent host DOM nodes keep WebGPU, WebGL, Iframe, and terminal instances alive across any tree mutation or pop-out.'}
                </p>
              </div>

              <div className="ld-card">
                <div className="ld-icon-box">
                  <Cpu size={18} />
                </div>
                <h3 className="ld-card-title">120fps Zero-Allocation</h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '드래그 및 리사이즈 핫 패스에서 임시 객체 생성을 배제하고 재사용 버퍼와 Direct-DOM 스타일 갱신으로 GC 끊김을 차단합니다.'
                    : 'Reusable TypedArray and geometry scratch buffers eliminate per-frame heap allocations during high-frequency sash resizing.'}
                </p>
              </div>

              <div className="ld-card">
                <div className="ld-icon-box">
                  <ShieldCheck size={18} />
                </div>
                <h3 className="ld-card-title">Protected CenterStage</h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '모든 문서 탭을 닫거나 외곽 패널을 접어도 중앙 메인 스테이지는 붕괴되지 않으며 5-Slot Slide-Over 드로어를 지원합니다.'
                    : 'Central document workspaces remain structurally protected while 5 peripheral EdgeSlots toggle between docked and overlay drawers.'}
                </p>
              </div>

              <div className="ld-card">
                <div className="ld-icon-box">
                  <LayoutGrid size={18} />
                </div>
                <h3 className="ld-card-title">Zero-Config Scoped CSS</h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? 'Tailwind 등 외부 프레임워크 의존성 없이 패키지 import 즉시 격리된 .rd-* 스타일과 CSS 변수 테마 토큰이 자동 주입됩니다.'
                    : 'Pure scoped .rd-* stylesheets auto-inject at the top of document.head with zero host CSS pollution and full CSS variable theming.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. 4-File Declarative Standard Quick Start */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-section-head">
              <h2 className="ld-section-title">
                {lang === 'ko'
                  ? '선언형 4-File 아키텍처 빠른 시작'
                  : 'Declarative 4-File Quick Start'}
              </h2>
              <p className="ld-section-desc">
                {lang === 'ko'
                  ? '레이아웃 토폴로지, 뷰 메타데이터, 패널 UI, 워크벤치 조립을 명확히 분리하여 유지보수성을 극대화합니다.'
                  : 'Clean separation between pure layout topology, view metadata registries, panel components, and workbench assembly.'}
              </p>
            </div>

            <div className="ld-code-card">
              <div className="ld-code-header">
                <div className="ld-code-tabs" role="tablist" aria-label="Quick start files">
                  {QUICKSTART_TAB_IDS.map(tabId => (
                    <button
                      key={tabId}
                      type="button"
                      role="tab"
                      aria-selected={activeCodeTab === tabId}
                      onClick={() => setActiveCodeTab(tabId)}
                      className={`ld-code-tab ${
                        activeCodeTab === tabId ? 'ld-code-tab-active' : ''
                      }`}
                    >
                      {tabId}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="ld-mini-btn"
                >
                  {copied ? (
                    <>
                      <Check size={13} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="ld-code-pre">
                <code>{QUICKSTART_FILES[activeCodeTab]}</code>
              </pre>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="ld-footer">
        <div className="ld-container ld-footer-inner">
          <span>RedDokia — High-Performance Web Docking Layout Engine</span>
          <div className="ld-footer-links">
            <a href={examplesUrl}>Examples</a>
            <a href={docsUrl}>Documentation</a>
            <a href={apiDocsUrl}>API Reference</a>
            <a
              href="https://github.com/redcamel/RedDokia"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingApp;
