import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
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
import { RedDokiaLogo } from '../common/RedDokiaLogo';

type LandingLang = 'ko' | 'en';
type TargetFramework = 'react' | 'vanilla';
type QuickStartTabId = 'index' | 'layoutSchema.ts' | 'viewsSchema.ts' | 'panels';

const ReactBrandIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="-11.5 -10.23174 23 20.46348"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const VanillaBrandIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
    <path
      d="M12.6 17.2c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-.9l1.1-.7c.2.4.5.6.9.6.5 0 .8-.2.8-.9v-4.9h1.3v4.7zm4.7 2.1c-1.3 0-2.1-.6-2.5-1.5l1.1-.6c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.1.7c-.2-.4-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 .9l.4.2c1.3.6 2 1.1 2 2.4 0 1.3-1 2-2.5 2z"
      fill="#111318"
    />
  </svg>
);

const LandingLangContext = createContext<LandingLang>('ko');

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
}) => {
  const lang = useContext(LandingLangContext);
  return (
    <div style={DEMO_TOOL_ROOT_STYLE}>
      <span style={DEMO_PILL_STYLE}>
        {Math.round(width)} × {Math.round(height)} px
      </span>
      <h3 style={DEMO_TITLE_STYLE}>
        {lang === 'ko' ? '씬 계층 구조' : 'Scene Hierarchy'}
      </h3>
      <p style={DEMO_BODY_STYLE}>
        {lang === 'ko'
          ? '탭을 다른 패널 위로 드래그하면 5방향 도킹 가이드가 나타납니다.'
          : 'Drag any tab onto another panel to preview 5-zone docking targets.'}
      </p>
      <div style={DEMO_BTN_ROW_STYLE}>
        <button
          type="button"
          style={DEMO_ACTION_BTN_STYLE}
          onClick={() => controller.openView('shader-preview')}
        >
          {lang === 'ko' ? '셰이더 탭 열기' : 'Focus Shader Tab'}
        </button>
      </div>
    </div>
  );
};

const ViewportKeepAlivePanel: React.FC<RedDokiaViewRenderProps> = ({
  width,
  height,
  controller
}) => {
  const lang = useContext(LandingLangContext);
  const mountIdRef = useRef<number>(0);
  const [ticks, setTicks] = useState(1);

  useEffect(() => {
    mountIdRef.current += 1;
    const timer = window.setInterval(() => {
      setTicks(v => v + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const mountCount = mountIdRef.current || 1;

  return (
    <div style={DEMO_PANEL_ROOT_STYLE}>
      <div style={DEMO_CARD_STYLE}>
        <span style={DEMO_PILL_STYLE}>
          {lang === 'ko'
            ? `상태 유지 확인 · 마운트 #${mountCount}`
            : `KEEP-ALIVE · MOUNT #${mountCount}`}
        </span>
        <div style={DEMO_METRIC_STYLE}>
          {lang === 'ko'
            ? `${Math.round(width)} × ${Math.round(height)} px · 실행 시간 ${ticks}s`
            : `${Math.round(width)} × ${Math.round(height)} px · Uptime ${ticks}s`}
        </div>
        <p style={DEMO_BODY_STYLE}>
          {lang === 'ko'
            ? '이 뷰포트를 분할하거나 플로팅 창으로 띄워도 타이머와 DOM 인스턴스는 초기화되지 않습니다.'
            : 'Split or detach this panel into a floating window—its state and DOM node stay intact.'}
        </p>
      </div>
      <div style={DEMO_BTN_ROW_STYLE}>
        <button
          type="button"
          style={DEMO_ACTION_BTN_STYLE}
          onClick={() => controller.floatView('viewport-main')}
        >
          {lang === 'ko' ? '플로팅 창으로 띄우기' : 'Float Viewport'}
        </button>
        <button
          type="button"
          style={DEMO_ACTION_BTN_STYLE}
          onClick={() => controller.toggleEdgeSlot('right-top')}
        >
          {lang === 'ko' ? '우측 인스펙터 토글' : 'Toggle Inspector'}
        </button>
      </div>
    </div>
  );
};

const ShaderPreviewPanel: React.FC<RedDokiaViewRenderProps> = () => {
  const lang = useContext(LandingLangContext);
  return (
    <div style={DEMO_PANEL_ROOT_STYLE}>
      <span style={DEMO_PILL_STYLE}>
        {lang === 'ko' ? 'WGSL 셰이더' : 'WGSL SHADER'}
      </span>
      <h3 style={DEMO_TITLE_STYLE}>PBRSurface.wgsl</h3>
      <p style={DEMO_BODY_STYLE}>
        {lang === 'ko'
          ? '탭을 우클릭하면 화면 분할, 탭 고정, 이름 변경, 외부 창 분리 메뉴를 바로 사용할 수 있습니다.'
          : 'Right-click any tab for instant split, pin, inline rename, and window detach actions.'}
      </p>
    </div>
  );
};

const InspectorPreviewPanel: React.FC<RedDokiaViewRenderProps> = ({
  width,
  height
}) => {
  const lang = useContext(LandingLangContext);
  return (
    <div style={DEMO_TOOL_ROOT_STYLE}>
      <span style={DEMO_PILL_STYLE}>
        INSPECTOR · {Math.round(width)} × {Math.round(height)} px
      </span>
      <h3 style={DEMO_TITLE_STYLE}>
        {lang === 'ko' ? '머티리얼 속성' : 'Material Properties'}
      </h3>
      <p style={DEMO_BODY_STYLE}>
        {lang === 'ko'
          ? '주변 도구 패널을 모두 접거나 닫아도 중앙 작업 영역의 레이아웃은 안정적으로 유지됩니다.'
          : 'Surrounding tool panels can fold or resize freely while the central workspace stays anchored.'}
      </p>
    </div>
  );
};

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

const QUICKSTART_FILES: Record<TargetFramework, Record<QuickStartTabId, string>> = {
  react: {
    index: `// index.tsx (React) — Core .rd-* styles auto-inject on import
import { RedDokia } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function StudioApp() {
  return (
    <RedDokia
      title="RedDokia Studio"
      storageKey="studio-layout-v1"
      views={viewsSchema}
      defaultLayout={layoutSchema}
    />
  );
}`,
    'layoutSchema.ts': `// layoutSchema.ts — 100% identical across React & Vanilla
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 250, views: ['hierarchy'] },
    { centerStage: true, size: 700, views: ['viewport', 'shader'] },
    { edgeSlot: 'right-top', size: 280, views: ['inspector'] }
  ]
};`,
    'viewsSchema.ts': `// viewsSchema.ts — 100% identical structure across React & Vanilla
import type { RedDokiaViewSchema } from 'reddokia';
import { HierarchyPanel, ViewportPanel, ShaderPanel, InspectorPanel } from './panels';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: 'Code2', component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', component: InspectorPanel }
];`,
    panels: `// panels.tsx (React Components)
import type React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const HierarchyPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Hierarchy</div>;
export const ViewportPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div>Viewport ({Math.round(width)} × {Math.round(height)} px)</div>
);
export const ShaderPanel: React.FC<RedDokiaViewRenderProps> = () => <div>WGSL Editor</div>;
export const InspectorPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Inspector</div>;`
  },
  vanilla: {
    index: `// index.ts (Vanilla TS/JS) — Zero external dependencies
import { createRedDokia } from 'reddokia/vanilla';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

const instance = createRedDokia(container, {
  title: 'RedDokia Studio',
  storageKey: 'studio-layout-v1',
  views: viewsSchema,
  defaultLayout: layoutSchema
});`,
    'layoutSchema.ts': `// layoutSchema.ts — 100% identical across React & Vanilla
import type { RedDokiaLayoutSchema } from 'reddokia/core';

export const layoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 250, views: ['hierarchy'] },
    { centerStage: true, size: 700, views: ['viewport', 'shader'] },
    { edgeSlot: 'right-top', size: 280, views: ['inspector'] }
  ]
};`,
    'viewsSchema.ts': `// viewsSchema.ts — 100% identical structure across React & Vanilla
import type { RedDokiaViewSchema } from 'reddokia/core';
import { HierarchyPanel, ViewportPanel, ShaderPanel, InspectorPanel } from './panels';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: 'Code2', component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', component: InspectorPanel }
];`,
    panels: `// panels.ts (Pure DOM Mount Functions)
import type { RedDokiaViewMountHandler } from 'reddokia/core';

export const HierarchyPanel: RedDokiaViewMountHandler = (el) => { el.textContent = 'Hierarchy'; };
export const ViewportPanel: RedDokiaViewMountHandler = (el, { width, height }) => {
  el.textContent = \`Viewport (\${Math.round(width)} × \${Math.round(height)} px)\`;
  return {
    update: (next) => { el.textContent = \`Viewport (\${Math.round(next.width)} × \${Math.round(next.height)} px)\`; }
  };
};
export const ShaderPanel: RedDokiaViewMountHandler = (el) => { el.textContent = 'WGSL Editor'; };
export const InspectorPanel: RedDokiaViewMountHandler = (el) => { el.textContent = 'Inspector'; };`
  }
};

const QUICKSTART_TAB_IDS: QuickStartTabId[] = [
  'index',
  'layoutSchema.ts',
  'viewsSchema.ts',
  'panels'
];

function getTabLabel(tabId: QuickStartTabId, fw: TargetFramework): string {
  if (tabId === 'index') return fw === 'react' ? 'index.tsx' : 'index.ts';
  if (tabId === 'panels') return fw === 'react' ? 'panels.tsx' : 'panels.ts';
  return tabId;
}

export function LandingApp() {
  const [lang, setLang] = useState<LandingLang>(getInitialLang);
  const [demoTheme, setDemoTheme] = useState<'dark' | 'light'>('dark');
  const [activeFw, setActiveFw] = useState<TargetFramework>('react');
  const [activeCodeTab, setActiveCodeTab] =
    useState<QuickStartTabId>('index');
  const [copied, setCopied] = useState(false);
  const demoCtrlRef = useRef<RedDokiaController | null>(null);

  const baseUrl = import.meta.env.BASE_URL;
  const examplesUrl = `${baseUrl}examples/`;
  const docsLocalePrefix = lang === 'ko' ? 'docs/ko/' : 'docs/en/';
  const docsUrl = `${baseUrl}${docsLocalePrefix}index.html`;
  const apiDocsUrl = `${baseUrl}${docsLocalePrefix}api/index.html`;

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
    const code = QUICKSTART_FILES[activeFw][activeCodeTab];
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <div className="ld-page">
      <div className="ld-backdrop" aria-hidden="true" />

      <header className="ld-header">
        <div className="ld-container ld-header-inner">
          <div className="ld-brand-group">
            <a href={baseUrl} className="ld-brand" aria-label="RedDokia">
              <RedDokiaLogo height={24} />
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

        <section className="ld-hero">
          <div className="ld-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="ld-eyebrow">
              <Sparkles size={13} />
              <span>
                {lang === 'ko'
                  ? '프레임워크 중립 도킹 레이아웃 엔진 · React & Vanilla TS'
                  : 'Universal Docking Layout Engine · React & Vanilla TS'}
              </span>
            </div>

            <h1 className="ld-hero-title">
              {lang === 'ko' ? (
                <>
                  전문가용 웹 워크스페이스를 위한
                  <br />
                  도킹 레이아웃 엔진
                </>
              ) : (
                <>
                  Modern Docking Layout Engine
                  <br />
                  for Web Workspaces
                </>
              )}
            </h1>

            <p className="ld-hero-lead">
              {lang === 'ko'
                ? '패널을 분할하고 플로팅 창이나 외부 모니터로 분리해도 작업 중인 캔버스와 에디터 상태는 그대로 유지됩니다. 외부 의존성 없는 순수 코어와 단일 인터페이스로 React, Vanilla 등 어떤 웹 환경에서도 120fps 워크스페이스를 구축하세요.'
                : 'Split, float, or detach panels to another monitor without ever losing canvas or editor state. Powered by a zero-dependency core and a unified API across React, Vanilla TS, and modern web frameworks.'}
            </p>

            <div className="ld-cta-row">
              <a href={examplesUrl} className="ld-btn-primary">
                <span>
                  {lang === 'ko'
                    ? '라이브 예제 둘러보기'
                    : 'Explore Live Examples'}
                </span>
                <ArrowRight size={16} />
              </a>
              <a href={docsUrl} className="ld-btn-secondary">
                <BookOpen size={16} />
                <span>
                  {lang === 'ko'
                    ? '문서 및 API'
                    : 'Documentation'}
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="ld-preview-section">
          <div className="ld-container">
            <div className="ld-preview-stage">
              <div className="ld-preview-shell">
                <div className="ld-preview-toolbar">
                  <div className="ld-preview-toolbar-left">
                    <span className="ld-live-dot" aria-hidden="true" />
                    <span className="ld-preview-caption">
                      {lang === 'ko'
                        ? '인터랙티브 프리뷰'
                        : 'Interactive Preview'}
                    </span>
                    <span className="ld-preview-hint">
                      {lang === 'ko'
                        ? '— 탭을 드래그해 분할하거나 경계선을 움직여 크기를 조절해 보세요'
                        : '— Drag any tab to dock, or resize panels directly below'}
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
                        {lang === 'ko' ? '전체 예제 열기' : 'Open Playground'}
                      </span>
                      <ArrowRight size={13} />
                    </a>
                  </div>
                </div>

                <div className="ld-preview-canvas">
                  <LandingLangContext.Provider value={lang}>
                    <RedDokiaGrid
                      ref={demoCtrlRef}
                      locale={lang}
                      defaultThemeId={demoTheme}
                      views={LANDING_DEMO_VIEWS}
                      defaultLayout={LANDING_DEMO_LAYOUT}
                    />
                  </LandingLangContext.Provider>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-init-head">
              <div>
                <h2 className="ld-section-title">
                  {lang === 'ko'
                    ? '환경별 초기화 코드 & 단일 스키마'
                    : 'Environment Setup & Unified Schemas'}
                </h2>
                <p className="ld-section-desc">
                  {lang === 'ko'
                    ? 'React와 Vanilla TS/JS 어디서든 동일한 layoutSchema.ts와 viewsSchema.ts를 그대로 사용합니다.'
                    : 'Use the exact same layoutSchema.ts and viewsSchema.ts in both React and Vanilla TS/JS.'}
                </p>
              </div>

              <div
                className="ld-fw-switcher"
                role="tablist"
                aria-label="Select target environment"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFw === 'react'}
                  onClick={() => setActiveFw('react')}
                  className={`ld-fw-btn ${
                    activeFw === 'react' ? 'ld-fw-btn-active' : ''
                  }`}
                >
                  <ReactBrandIcon size={17} />
                  <span>React</span>
                  <span className="ld-fw-pkg">reddokia</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFw === 'vanilla'}
                  onClick={() => setActiveFw('vanilla')}
                  className={`ld-fw-btn ${
                    activeFw === 'vanilla' ? 'ld-fw-btn-active' : ''
                  }`}
                >
                  <VanillaBrandIcon size={17} />
                  <span>Vanilla TS / JS</span>
                  <span className="ld-fw-pkg">reddokia/vanilla</span>
                </button>
              </div>
            </div>

            <div className="ld-code-card">
              <div className="ld-code-header">
                <div
                  className="ld-code-tabs"
                  role="tablist"
                  aria-label="Quick start files"
                >
                  {QUICKSTART_TAB_IDS.map(tabId => {
                    const label = getTabLabel(tabId, activeFw);
                    const isShared =
                      tabId === 'layoutSchema.ts' ||
                      tabId === 'viewsSchema.ts';
                    return (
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
                        <span>{label}</span>
                        {isShared && (
                          <span className="ld-code-tab-badge">SHARED</span>
                        )}
                      </button>
                    );
                  })}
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
                <code>{QUICKSTART_FILES[activeFw][activeCodeTab]}</code>
              </pre>
            </div>
          </div>
        </section>

        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-section-head">
              <h2 className="ld-section-title">
                {lang === 'ko'
                  ? '실전 쇼케이스 & 30단계 가이드'
                  : 'Interactive Showcases & 30-Step Guide'}
              </h2>
              <p className="ld-section-desc">
                {lang === 'ko'
                  ? '실제 애플리케이션 구성을 담은 쇼케이스부터 개별 기능 예제까지, 동작하는 화면과 전체 소스 코드를 나란히 살펴보세요.'
                  : 'Explore complete workspace demos and focused feature examples with live controls and full source code.'}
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
                    ? 'WebGPU 3D & 셰이더 스튜디오'
                    : 'WebGPU 3D & Shader Studio'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '실시간 3D 뷰포트를 끊김 없이 플로팅 창으로 분리하고, 오버레이 에셋 드로어와 동적 셰이더 탭을 조합한 그래픽스 툴 예제입니다.'
                    : 'A 3D creative workspace with a persistent live viewport, slide-over asset drawer, and dynamic shader tabs.'}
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
                    ? 'AI 코드 에디터 워크벤치'
                    : 'AI Code Editor Workbench'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '프리뷰 탭 자동 전환, 미저장 표시, 슬라이드형 AI 어시스턴트 드로어, 레이아웃 실행 취소(Undo/Redo)를 갖춘 에디터 예제입니다.'
                    : 'A modern code editor layout with preview tabs, unsaved indicators, an overlay AI assistant, and layout Undo/Redo.'}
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
                    ? '단계별 핵심 기능 가이드'
                    : 'Step-by-Step Feature Guide'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '화면 분할과 크기 제약부터 탭 생명주기, 멀티 모니터 팝아웃, 레이아웃 저장까지 30개 예제로 차근차근 익힐 수 있습니다.'
                    : 'Learn each capability one step at a time—from basic splits and constraints to multi-monitor pop-outs and JSON persistence.'}
                </p>
                <span className="ld-card-cta">
                  <span>{lang === 'ko' ? 'Step 01부터 시작' : 'Start Step 01'}</span>
                  <ArrowRight size={14} />
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-section-head">
              <h2 className="ld-section-title">
                {lang === 'ko' ? '핵심 설계 원칙' : 'Core Architecture'}
              </h2>
              <p className="ld-section-desc">
                {lang === 'ko'
                  ? '순수 코어(Core), React, Vanilla 3계층 아키텍처 위에서 상태 유지와 120fps 반응성을 보장하는 네 가지 기반 기술입니다.'
                  : 'Built on a clean Core, React, and Vanilla 3-tier architecture for stateful canvases and dense multi-panel tools.'}
              </p>
            </div>

            <div className="ld-grid-4">
              <div className="ld-card">
                <div className="ld-icon-box">
                  <Layers size={18} />
                </div>
                <h3 className="ld-card-title">
                  {lang === 'ko'
                    ? '끊김 없는 뷰 상태 유지'
                    : 'Zero-Unmount View Hosting'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '패널 구조가 바뀌거나 플로팅·외부 창으로 이동해도 영구 DOM 호스트와 컴포넌트 인스턴스를 그대로 유지해 3D 캔버스와 에디터 컨텍스트를 보존합니다.'
                    : 'Persistent DOM hosts keep WebGPU canvases, iframes, and editors alive across splits, floating windows, and pop-outs.'}
                </p>
              </div>

              <div className="ld-card">
                <div className="ld-icon-box">
                  <Cpu size={18} />
                </div>
                <h3 className="ld-card-title">
                  {lang === 'ko'
                    ? '120fps 저지연 리사이징'
                    : '120fps Direct-DOM Resizing'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '고빈도 드래그 구간에서 임시 객체 생성과 불필요한 리렌더링을 배제하고, 사전 할당 버퍼와 직접 DOM 갱신으로 매끄러운 리사이징을 구현합니다.'
                    : 'Pre-allocated geometry buffers and direct DOM updates eliminate frame drops and GC pauses while dragging sashes.'}
                </p>
              </div>

              <div className="ld-card">
                <div className="ld-icon-box">
                  <ShieldCheck size={18} />
                </div>
                <h3 className="ld-card-title">
                  {lang === 'ko'
                    ? '흔들리지 않는 중앙 작업 영역'
                    : 'Protected Center Workspace'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? '문서 탭을 모두 닫거나 사이드바를 여닫아도 중심 작업 공간이 무너지지 않으며, 5개 외곽 슬롯을 고정 도킹과 슬라이드 오버 드로어로 유연하게 전환합니다.'
                    : 'Your primary canvas or editor stays structurally anchored while 5 peripheral slots switch seamlessly between docked panels and slide-over drawers.'}
                </p>
              </div>

              <div className="ld-card">
                <div className="ld-icon-box">
                  <LayoutGrid size={18} />
                </div>
                <h3 className="ld-card-title">
                  {lang === 'ko'
                    ? '단일 인터페이스 & 자동 스코프 CSS'
                    : 'Universal API & Scoped CSS'}
                </h3>
                <p className="ld-card-body">
                  {lang === 'ko'
                    ? 'React와 Vanilla 어디서든 동일한 레이아웃·뷰 스키마와 컨트롤러 인터페이스를 공유하며, 격리된 스타일이 자동 주입되어 즉시 동작합니다.'
                    : 'Share the exact same layout schemas, view specs, and controller API across environments with auto-injected scoped styles.'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ld-footer">
        <div className="ld-container ld-footer-inner">
          <span>RedDokia — Modern Docking Layout Engine for Web Workspaces</span>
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
