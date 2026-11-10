import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Play,
  RotateCcw,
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

        {/* Section: Production Showcases & 6-Track Curriculum */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-section-head ld-section-head-split">
              <div>
                <h2 className="ld-section-title">
                  {lang === 'ko'
                    ? '실전 워크스페이스 쇼케이스'
                    : 'Production Workspace Showcases'}
                </h2>
                <p className="ld-section-desc">
                  {lang === 'ko'
                    ? '실제 프로덕션 환경을 그대로 구현한 완성형 워크벤치 데모를 브라우저에서 즉시 실행하고 전체 4-File 소스를 확인하세요.'
                    : 'Launch complete production-grade workspaces with live controls, floating windows, and full 4-File source code.'}
                </p>
              </div>
              <a href={examplesUrl} className="ld-section-link">
                <span>
                  {lang === 'ko'
                    ? '전체 플레이그라운드 열기'
                    : 'Open Full Playground'}
                </span>
                <ArrowRight size={14} />
              </a>
            </div>

            <div className="ld-showcase-grid">
              {/* Showcase 1: WebGPU 3D & Shader Studio */}
              <a
                href={`${examplesUrl}#showcase-webgpu-studio`}
                className="ld-showcase-card"
              >
                <div className="ld-showcase-content">
                  <div className="ld-card-top">
                    <span className="ld-card-badge">SHOWCASE 01 · 3D STUDIO</span>
                    <ArrowRight size={16} className="ld-key-icon" />
                  </div>
                  <h3 className="ld-showcase-title">
                    {lang === 'ko'
                      ? 'WebGPU 3D & 셰이더 스튜디오'
                      : 'WebGPU 3D & Shader Studio'}
                  </h3>
                  <p className="ld-card-body">
                    {lang === 'ko'
                      ? '실시간 3D 캔버스 컨텍스트를 잃지 않고 플로팅 창과 분할 뷰로 자유롭게 이동하며, 슬라이드 오버 에셋 브라우저와 동적 셰이더 탭을 조합한 그래픽스 툴입니다.'
                      : 'A 3D creative studio featuring a persistent live viewport across splits and floating windows, an overlay asset drawer, and dynamic shader tabs.'}
                  </p>
                  <div className="ld-tag-row">
                    <span className="ld-feature-pill">Zero-Unmount Viewport</span>
                    <span className="ld-feature-pill">Floating Window</span>
                    <span className="ld-feature-pill">Slide-Over Asset Drawer</span>
                    <span className="ld-feature-pill">Dynamic Tabs</span>
                  </div>
                  <span className="ld-card-cta">
                    <span>
                      {lang === 'ko'
                        ? 'WebGPU 스튜디오 실행하기'
                        : 'Launch WebGPU Studio'}
                    </span>
                    <ArrowRight size={14} />
                  </span>
                </div>

                <div className="ld-showcase-visual" aria-hidden="true">
                  <div className="ld-mini-wb">
                    <div className="ld-mini-wb-top">
                      <span className="ld-mini-dots" />
                      <span className="ld-mini-label">webgpu-studio</span>
                    </div>
                    <div className="ld-mini-wb-body">
                      <div className="ld-mini-slot-left">
                        <div className="ld-mini-bar" />
                        <div className="ld-mini-bar short" />
                        <div className="ld-mini-bar" />
                      </div>
                      <div className="ld-mini-center-3d">
                        <div className="ld-mini-3d-wire">
                          <span className="ld-mini-cube-ring" />
                          <span className="ld-mini-badge-accent">60 FPS LIVE</span>
                        </div>
                        <div className="ld-mini-drawer-bottom">
                          <span>Asset Browser (Slide-Over Drawer)</span>
                        </div>
                      </div>
                      <div className="ld-mini-slot-right">
                        <div className="ld-mini-bar" />
                        <div className="ld-mini-bar short" />
                      </div>
                      <div className="ld-mini-float-win">
                        <div className="ld-mini-float-head">Shader Graph (Floating)</div>
                        <div className="ld-mini-float-body">
                          <span className="ld-mini-node" />
                          <span className="ld-mini-node" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </a>

              {/* Showcase 2: AI Code Editor Workbench */}
              <a
                href={`${examplesUrl}#showcase-ai-ide`}
                className="ld-showcase-card"
              >
                <div className="ld-showcase-content">
                  <div className="ld-card-top">
                    <span className="ld-card-badge">SHOWCASE 02 · AI IDE</span>
                    <ArrowRight size={16} className="ld-key-icon" />
                  </div>
                  <h3 className="ld-showcase-title">
                    {lang === 'ko'
                      ? 'AI 코드 에디터 워크벤치'
                      : 'AI Code Editor Workbench'}
                  </h3>
                  <p className="ld-card-body">
                    {lang === 'ko'
                      ? '프리뷰 탭 자동 승격, 미저장 파일 닫기 보호(Close Guard), 우측 오버레이 AI 코파일럿 드로어, 50단계 레이아웃 타임머신(Undo/Redo)을 갖춘 IDE 데모입니다.'
                      : 'A full-featured IDE layout with preview tab promotion, dirty close guards, an overlay AI Copilot drawer, and 50-step layout Undo/Redo.'}
                  </p>
                  <div className="ld-tag-row">
                    <span className="ld-feature-pill">Preview Tab</span>
                    <span className="ld-feature-pill">Dirty Close Guard</span>
                    <span className="ld-feature-pill">Overlay AI Drawer</span>
                    <span className="ld-feature-pill">Layout Undo / Redo</span>
                  </div>
                  <span className="ld-card-cta">
                    <span>
                      {lang === 'ko'
                        ? 'AI 에디터 데모 실행하기'
                        : 'Launch AI Code IDE'}
                    </span>
                    <ArrowRight size={14} />
                  </span>
                </div>

                <div className="ld-showcase-visual" aria-hidden="true">
                  <div className="ld-mini-wb">
                    <div className="ld-mini-wb-top">
                      <span className="ld-mini-dots" />
                      <span className="ld-mini-label">ai-code-ide</span>
                    </div>
                    <div className="ld-mini-wb-body">
                      <div className="ld-mini-slot-left">
                        <div className="ld-mini-bar" />
                        <div className="ld-mini-bar" />
                        <div className="ld-mini-bar short" />
                      </div>
                      <div className="ld-mini-center-ide">
                        <div className="ld-mini-ide-tabs">
                          <span className="ld-mini-tab active">App.tsx ●</span>
                          <span className="ld-mini-tab italic">preview.ts</span>
                        </div>
                        <div className="ld-mini-ide-split">
                          <div className="ld-mini-code-pane">
                            <div className="ld-mini-bar accent" />
                            <div className="ld-mini-bar" />
                            <div className="ld-mini-bar short" />
                          </div>
                          <div className="ld-mini-term-pane">
                            <span className="ld-mini-term-text">$ npm test ✓ 79 passed</span>
                          </div>
                        </div>
                        <div className="ld-mini-drawer-right">
                          <span className="ld-mini-badge-teal">AI Copilot</span>
                          <div className="ld-mini-bar" />
                          <div className="ld-mini-bar short" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            </div>

            {/* 6-Track 30-Step Curriculum Map */}
            <div className="ld-curriculum-block">
              <div className="ld-curriculum-head">
                <div>
                  <span className="ld-sub-eyebrow">6 TRACKS · 30 INTERACTIVE STEPS</span>
                  <h3 className="ld-curriculum-title">
                    {lang === 'ko'
                      ? '30단계 인터랙티브 기능 커리큘럼'
                      : '30-Step Interactive Feature Curriculum'}
                  </h3>
                </div>
                <p className="ld-curriculum-desc">
                  {lang === 'ko'
                    ? '기초 화면 분할부터 멀티 모니터 팝아웃과 JSON 타임머신까지, 원하는 트랙을 클릭하면 해당 단계의 라이브 예제와 4-File 소스로 즉시 이동합니다.'
                    : 'Jump straight into any track—each step runs live in your browser with interactive quests and complete 4-File source inspection.'}
                </p>
              </div>

              <div className="ld-curriculum-grid">
                <a
                  href={`${examplesUrl}#step01-quickstart`}
                  className="ld-track-card"
                >
                  <div className="ld-track-top">
                    <span className="ld-track-step-badge">TRACK 01 · STEP 01–05</span>
                    <ArrowRight size={14} className="ld-track-arrow" />
                  </div>
                  <h4 className="ld-track-title">
                    {lang === 'ko'
                      ? '코어 그리드 & 레이아웃 제약'
                      : 'Core Grid & Constraints'}
                  </h4>
                  <p className="ld-track-body">
                    {lang === 'ko'
                      ? 'Quickstart, 수평·수직 다중 분할, 코너 레이아웃, 최소/최대 크기 고정 제약, 중앙 작업 영역 보호'
                      : 'Quickstart, H/V multi-splits, corner layouts, min/max & fixed size constraints, protected center stage'}
                  </p>
                  <div className="ld-track-pills">
                    <span>minWidth/Max</span>
                    <span>collapsible</span>
                    <span>centerProtected</span>
                  </div>
                </a>

                <a
                  href={`${examplesUrl}#step06-edge-slots`}
                  className="ld-track-card"
                >
                  <div className="ld-track-top">
                    <span className="ld-track-step-badge">TRACK 02 · STEP 06–10</span>
                    <ArrowRight size={14} className="ld-track-arrow" />
                  </div>
                  <h4 className="ld-track-title">
                    {lang === 'ko'
                      ? '워크벤치 쉘 & 슬라이드 드로어'
                      : 'Workbench Shell & Drawers'}
                  </h4>
                  <p className="ld-track-body">
                    {lang === 'ko'
                      ? '5-Slot 외곽 도킹(Left/Right/Top/Bottom), 오버레이 드로어 전환, 헤더 숨김·잠금, 상단/상태바, 커맨드 팔레트'
                      : '5-slot peripheral docking, slide-over drawers, headerless/locked panels, shell chrome, Ctrl+K command palette'}
                  </p>
                  <div className="ld-track-pills">
                    <span>dockMode: &apos;drawer&apos;</span>
                    <span>chrome: &apos;none&apos;</span>
                    <span>Ctrl+K</span>
                  </div>
                </a>

                <a
                  href={`${examplesUrl}#step11-compass-docking`}
                  className="ld-track-card"
                >
                  <div className="ld-track-top">
                    <span className="ld-track-step-badge">TRACK 03 · STEP 11–15</span>
                    <ArrowRight size={14} className="ld-track-arrow" />
                  </div>
                  <h4 className="ld-track-title">
                    {lang === 'ko'
                      ? '나침반 도킹 & 탭 생명주기'
                      : 'Compass Docking & Tab UX'}
                  </h4>
                  <p className="ld-track-body">
                    {lang === 'ko'
                      ? '5방향 중앙 나침반 & 4방향 외곽 드롭존, 프리뷰 탭 자동 승격, 더블클릭 이름 변경, 핀 고정, 미저장(Dirty) 배지'
                      : '5-zone compass & 4-edge drop targets, preview tab promotion, inline rename, pinned tabs, dirty indicators'}
                  </p>
                  <div className="ld-track-pills">
                    <span>5-Zone Compass</span>
                    <span>Preview Tab</span>
                    <span>Pinned &amp; Dirty</span>
                  </div>
                </a>

                <a
                  href={`${examplesUrl}#step16-close-guard`}
                  className="ld-track-card"
                >
                  <div className="ld-track-top">
                    <span className="ld-track-step-badge">TRACK 04 · STEP 16–20</span>
                    <ArrowRight size={14} className="ld-track-arrow" />
                  </div>
                  <h4 className="ld-track-title">
                    {lang === 'ko'
                      ? '탭 보호 · 커스텀 UI & 외부 제어'
                      : 'Close Guard, Custom UI & API'}
                  </h4>
                  <p className="ld-track-body">
                    {lang === 'ko'
                      ? '비동기 닫기 방지(Close Guard), 대량 닫기 & MRU 포커스 복원, 커스텀 탭 렌더러, 컨텍스트 메뉴, 외부 컨트롤러 API'
                      : 'Async close guards, bulk close with MRU focus, custom tab renderer, context menus, RedDokiaController API'}
                  </p>
                  <div className="ld-track-pills">
                    <span>onBeforeViewClose</span>
                    <span>renderTab</span>
                    <span>controller.*</span>
                  </div>
                </a>

                <a
                  href={`${examplesUrl}#step21-dynamic-views`}
                  className="ld-track-card"
                >
                  <div className="ld-track-top">
                    <span className="ld-track-step-badge">TRACK 05 · STEP 21–25</span>
                    <ArrowRight size={14} className="ld-track-arrow" />
                  </div>
                  <h4 className="ld-track-title">
                    {lang === 'ko'
                      ? '포털 · 플로팅 창 & 멀티 모니터'
                      : 'Portals, Floating & Multi-Monitor'}
                  </h4>
                  <p className="ld-track-body">
                    {lang === 'ko'
                      ? '런타임 동적 뷰 등록, Zero-Unmount 뷰 호스팅, Z-Index 플로팅 윈도우, 세컨드 모니터 팝아웃(window.open), 자동 저장'
                      : 'Runtime dynamic views, Zero-Unmount DOM hosting, z-ordered floating windows, multi-monitor pop-outs, auto-persistence'}
                  </p>
                  <div className="ld-track-pills">
                    <span>Zero-Unmount</span>
                    <span>floatView()</span>
                    <span>popoutView()</span>
                  </div>
                </a>

                <a
                  href={`${examplesUrl}#step26-json-snapshot`}
                  className="ld-track-card"
                >
                  <div className="ld-track-top">
                    <span className="ld-track-step-badge">TRACK 06 · STEP 26–30</span>
                    <ArrowRight size={14} className="ld-track-arrow" />
                  </div>
                  <h4 className="ld-track-title">
                    {lang === 'ko'
                      ? 'JSON 스냅샷 · 타임머신 & 반응형'
                      : 'Snapshots, Time Machine & A11y'}
                  </h4>
                  <p className="ld-track-body">
                    {lang === 'ko'
                      ? 'JSON 직렬화/역직렬화, 50단계 레이아웃 타임머신(Undo/Redo), 좁은 화면 자동 축소, 테마/다국어(KO/EN), 키보드 새시 제어'
                      : 'JSON snapshot import/export, 50-step Undo/Redo history, responsive auto-collapse, themes & i18n, keyboard sash A11y'}
                  </p>
                  <div className="ld-track-pills">
                    <span>exportSnapshot()</span>
                    <span>undo / redo</span>
                    <span>Responsive &amp; A11y</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Visual Architecture & Capabilities Bento Grid */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-section-head">
              <span className="ld-sub-eyebrow">ENGINE ARCHITECTURE &amp; CAPABILITIES</span>
              <h2 className="ld-section-title">
                {lang === 'ko'
                  ? '데스크톱 급 웹 워크스페이스를 위한 엔지니어링'
                  : 'Engineered for Desktop-Class Web Workspaces'}
              </h2>
              <p className="ld-section-desc">
                {lang === 'ko'
                  ? '단일 스키마로 동작하는 3계층(Core · React · Vanilla) 구조부터 멀티 모니터 팝아웃과 내장 단축키까지, 복잡한 워크벤치 요구사항을 기본 내장했습니다.'
                  : 'From a unified 3-tier architecture to multi-monitor pop-outs and built-in keyboard ergonomics, everything is ready out of the box.'}
              </p>
            </div>

            <div className="ld-bento-grid">
              {/* Bento 1 (Wide 7-col): 3-Tier Universal Architecture */}
              <div className="ld-bento-card ld-bento-span-7">
                <div className="ld-bento-text">
                  <span className="ld-bento-kicker">3-TIER UNIVERSAL ARCHITECTURE</span>
                  <h3 className="ld-bento-title">
                    {lang === 'ko'
                      ? '하나의 스키마와 컨트롤러로 모든 프레임워크에서 동작'
                      : 'One Schema & Controller Across Every Environment'}
                  </h3>
                  <p className="ld-bento-desc">
                    {lang === 'ko'
                      ? 'layoutSchema.ts, viewsSchema.ts, 그리고 RedDokiaController 인터페이스가 100% 동일합니다. 순수 코어 엔진(reddokia/core) 위에서 React와 Vanilla TS는 물론 Vue·Svelte까지 일관되게 통합됩니다.'
                      : 'Share 100% identical layoutSchema.ts, viewsSchema.ts, and RedDokiaController API across React, Vanilla TS, Vue, and Svelte on top of a zero-dependency core.'}
                  </p>
                </div>

                <div className="ld-arch-diagram" aria-hidden="true">
                  <div className="ld-arch-tier ld-arch-tier-schema">
                    <span className="ld-arch-tier-label">UNIFIED CONTRACT</span>
                    <div className="ld-arch-chips">
                      <code>layoutSchema.ts</code>
                      <code>viewsSchema.ts</code>
                      <code>RedDokiaController</code>
                    </div>
                  </div>
                  <div className="ld-arch-tier ld-arch-tier-adapters">
                    <div className="ld-arch-adapter active-react">
                      <strong>reddokia</strong>
                      <span>React &lt;RedDokia /&gt;</span>
                    </div>
                    <div className="ld-arch-adapter active-vanilla">
                      <strong>reddokia/vanilla</strong>
                      <span>Vanilla · Vue · Svelte</span>
                    </div>
                  </div>
                  <div className="ld-arch-tier ld-arch-tier-core">
                    <span className="ld-arch-tier-label">ZERO-DEPENDENCY CORE (reddokia/core)</span>
                    <div className="ld-arch-chips">
                      <span>120fps Geometry Solver</span>
                      <span>Hit Tester</span>
                      <span>Snapshot &amp; 50-Step History</span>
                      <span>Auto-Scoped CSS</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento 2 (5-col): 5-Zone Compass & 5-Slot Drawers */}
              <div className="ld-bento-card ld-bento-span-5">
                <div className="ld-bento-text">
                  <span className="ld-bento-kicker">SPATIAL DOCKING &amp; DRAWERS</span>
                  <h3 className="ld-bento-title">
                    {lang === 'ko'
                      ? '5방향 나침반 도킹 & 5-Slot 드로어'
                      : '5-Zone Compass & 5-Slot Drawers'}
                  </h3>
                  <p className="ld-bento-desc">
                    {lang === 'ko'
                      ? '중앙 작업 영역을 지키는 5방향 분할 도킹과, 고정 패널(Docked) 및 오버레이 드로어(Drawer)를 넘나드는 5개 외곽 슬롯을 제공합니다.'
                      : 'Drop tabs into 5 directional zones or toggle 5 peripheral slots between pinned panels and slide-over drawers.'}
                  </p>
                </div>

                <div className="ld-compass-diagram" aria-hidden="true">
                  <div className="ld-compass-outer">
                    <span className="ld-slot-pill top">Top Slot</span>
                    <span className="ld-slot-pill left">Left</span>
                    <div className="ld-compass-cross">
                      <span className="ld-cz up">N</span>
                      <span className="ld-cz left">W</span>
                      <span className="ld-cz center">TAB</span>
                      <span className="ld-cz right">E</span>
                      <span className="ld-cz down">S</span>
                    </div>
                    <span className="ld-slot-pill right">Right</span>
                    <span className="ld-slot-pill bottom">Bottom &amp; Bar Slots</span>
                  </div>
                </div>
              </div>

              {/* Bento 3 (5-col): Zero-Unmount & Multi-Monitor Pop-out */}
              <div className="ld-bento-card ld-bento-span-5">
                <div className="ld-bento-text">
                  <span className="ld-bento-kicker">PERSISTENT VIEW HOSTING</span>
                  <h3 className="ld-bento-title">
                    {lang === 'ko'
                      ? 'Zero-Unmount 플로팅 & 멀티 모니터 팝아웃'
                      : 'Zero-Unmount Floating & Multi-Monitor'}
                  </h3>
                  <p className="ld-bento-desc">
                    {lang === 'ko'
                      ? '그리드 분할, Z-Index 플로팅 창, 외부 브라우저 창(window.open) 사이를 오가도 WebGPU 캔버스와 에디터 상태가 언마운트 없이 유지됩니다.'
                      : 'Move views across split grids, floating windows, and secondary monitor pop-outs without ever unmounting stateful canvases.'}
                  </p>
                </div>

                <div className="ld-host-diagram" aria-hidden="true">
                  <div className="ld-host-stage">
                    <div className="ld-host-box">
                      <span className="ld-host-tag">1. Docked Grid</span>
                      <strong>Live View Host</strong>
                    </div>
                    <span className="ld-host-arrow">⇄</span>
                    <div className="ld-host-box">
                      <span className="ld-host-tag">2. Floating Z-Layer</span>
                      <strong>0 Remounts</strong>
                    </div>
                    <span className="ld-host-arrow">⇄</span>
                    <div className="ld-host-box accent">
                      <span className="ld-host-tag">3. window.open()</span>
                      <strong>2nd Monitor</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento 4 (Wide 7-col): Built-in Desktop Ergonomics & Shortcuts */}
              <div className="ld-bento-card ld-bento-span-7">
                <div className="ld-bento-text">
                  <span className="ld-bento-kicker">BUILT-IN WORKBENCH ERGONOMICS</span>
                  <h3 className="ld-bento-title">
                    {lang === 'ko'
                      ? '별도 구현 없이 바로 쓰는 데스크톱 급 단축키 & UX'
                      : 'Built-in Keyboard Shortcuts & Desktop Ergonomics'}
                  </h3>
                  <p className="ld-bento-desc">
                    {lang === 'ko'
                      ? '커맨드 팔레트, 50단계 레이아웃 실행 취소, 더블클릭 최대화, 키보드 새시 정밀 조절, 한/영 로케일과 테마가 기본 탑재되어 있습니다.'
                      : 'Command palette, 50-step Undo/Redo, double-click maximize, keyboard sash resizing, and dark/light themes come standard.'}
                  </p>
                </div>

                <div className="ld-ergo-grid" aria-hidden="true">
                  <div className="ld-ergo-item">
                    <kbd className="ld-kbd">Ctrl / ⌘ + K</kbd>
                    <span>
                      {lang === 'ko'
                        ? '내장 커맨드 팔레트 모달'
                        : 'Command Palette Modal'}
                    </span>
                  </div>
                  <div className="ld-ergo-item">
                    <kbd className="ld-kbd">Ctrl / ⌘ + Z · Y</kbd>
                    <span>
                      {lang === 'ko'
                        ? '50단계 레이아웃 Undo / Redo'
                        : '50-Step Layout Time Machine'}
                    </span>
                  </div>
                  <div className="ld-ergo-item">
                    <kbd className="ld-kbd">Double Click</kbd>
                    <span>
                      {lang === 'ko'
                        ? '탭 최대화 & 새시 비율 초기화'
                        : 'Maximize Group / Reset Sash'}
                    </span>
                  </div>
                  <div className="ld-ergo-item">
                    <kbd className="ld-kbd">← ↑ ↓ →</kbd>
                    <span>
                      {lang === 'ko'
                        ? '키보드 새시 리사이징 (1px / 10px)'
                        : 'A11y Keyboard Sash Resizing'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Quick Start CTA Banner */}
            <div className="ld-cta-banner">
              <div className="ld-cta-left">
                <h3 className="ld-cta-title">
                  {lang === 'ko'
                    ? '지금 바로 RedDokia 워크스페이스를 시작해보세요'
                    : 'Ready to Build Your Next Web Workspace?'}
                </h3>
                <p className="ld-cta-desc">
                  {lang === 'ko'
                    ? '단일 패키지 설치로 React(reddokia), Vanilla TS(reddokia/vanilla), 코어 엔진(reddokia/core)을 모두 사용할 수 있습니다.'
                    : 'Install once and import reddokia, reddokia/vanilla, or reddokia/core with zero external CSS setup.'}
                </p>
              </div>
              <div className="ld-cta-actions">
                <a href={examplesUrl} className="ld-btn ld-btn-primary">
                  <Play size={14} fill="currentColor" />
                  <span>
                    {lang === 'ko'
                      ? '30단계 가이드 시작하기'
                      : 'Start 30-Step Guide'}
                  </span>
                </a>
                <a href={docsUrl} className="ld-btn ld-btn-secondary">
                  <BookOpen size={15} />
                  <span>{lang === 'ko' ? '문서 및 API 보기' : 'Read the Docs'}</span>
                </a>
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
