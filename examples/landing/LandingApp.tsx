import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  ExternalLink,
  History,
  Layers,
  Maximize2,
  PanelRight,
  Play,
  RotateCcw,
  Sparkles,
  SunMoon,
  Terminal
} from 'lucide-react';
import {
  RedDokiaGrid,
  type RedDokiaController,
  type RedDokiaLayoutSchema,
  type RedDokiaViewRenderProps,
  type RedDokiaViewSchema
} from 'reddokia/react';
import { RedDokiaLogo } from '../common/RedDokiaLogo';
import {
  getCachedHighlightedLines,
  highlightCodeLines,
  inferCodeLangFromFilename,
  type HighlightedCodeSpan
} from '../common/syntaxHighlighter';

type LandingLang = 'ko' | 'en';
type TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';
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

const VueBrandIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path d="M2 3h4l6 10.4L18 3h4L12 20.4 2 3z" fill="#41B883" />
    <path d="M6 3h3.6L12 7.2 14.4 3H18l-6 10.4L6 3z" fill="#35495E" />
  </svg>
);

const SvelteBrandIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M19.6 5.2C18 2.8 14.7 2.1 12.2 3.7L6.7 7.2C4.8 8.4 3.9 10.6 4.4 12.8c.2.8.6 1.5 1.1 2.1-.4.7-.6 1.5-.6 2.3 0 .8.2 1.6.7 2.4 1.6 2.4 4.9 3.1 7.4 1.5l5.5-3.5c1.9-1.2 2.8-3.4 2.3-5.6-.2-.8-.6-1.5-1.1-2.1.4-.7.6-1.5.6-2.3 0-.8-.2-1.6-.7-2.4z"
      fill="#FF3E00"
    />
    <path
      d="M10.8 18.2c-1.4.4-2.9-.2-3.6-1.4-.2-.4-.4-.9-.4-1.4 0-.3.1-.7.2-1l.2-.4.4.3c.8.6 1.8.9 2.8 1l.3.1-.1.3c-.1.4 0 .8.2 1.1.4.6 1.2.8 1.8.4l4.7-3c.4-.2.6-.6.6-1.1 0-.2-.1-.5-.2-.7-.4-.6-1.1-.8-1.8-.5l-1.8 1.1c-1.4.9-3.3.5-4.3-.9-.4-.6-.6-1.3-.6-2.1 0-1.3.7-2.5 1.8-3.2l4.7-3c1.4-.4 2.9.2 3.6 1.4.2.4.4.9.4 1.4 0 .3-.1.7-.2 1l-.2.4-.4-.3c-.8-.6-1.8-.9-2.8-1l-.3-.1.1-.3c.1-.4 0-.8-.2-1.1-.4-.6-1.2-.8-1.8-.4l-4.7 3c-.4.2-.6.6-.6 1.1 0 .2.1.5.2.7.4.6 1.1.8 1.8.5l1.8-1.1c1.4-.9 3.3-.5 4.3.9.4.6.6 1.3.6 2.1 0 1.3-.7 2.5-1.8 3.2l-4.7 3z"
      fill="#FFFFFF"
    />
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

const SHARED_LAYOUT_SCHEMA_CODE = `// layoutSchema.ts — 100% identical across React, Vue, Svelte & Vanilla
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 250, views: ['hierarchy'] },
    { centerStage: true, size: 700, views: ['viewport', 'shader'] },
    { edgeSlot: 'right-top', size: 280, views: ['inspector'] }
  ]
};`;

const SHARED_VIEWS_SCHEMA_CODE = `// viewsSchema.ts — 100% identical structure across React, Vue, Svelte & Vanilla
import type { RedDokiaViewSchema } from 'reddokia';
import HierarchyPanel from './HierarchyPanel';
import InspectorPanel from './InspectorPanel';
import ShaderPanel from './ShaderPanel';
import ViewportPanel from './ViewportPanel';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: 'Code2', component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', component: InspectorPanel }
];`;

const QUICKSTART_FILES: Record<TargetFramework, Record<QuickStartTabId, string>> = {
  react: {
    index: `// App.tsx (React) — Scoped .rd-* styles auto-inject on import
import { RedDokia } from 'reddokia/react';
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
    'layoutSchema.ts': SHARED_LAYOUT_SCHEMA_CODE,
    'viewsSchema.ts': SHARED_VIEWS_SCHEMA_CODE,
    panels: `// ViewportPanel.tsx (React Component)
import type { RedDokiaViewRenderProps } from 'reddokia';

export default function ViewportPanel({ width, height }: RedDokiaViewRenderProps) {
  return <div>Viewport ({Math.round(width)} × {Math.round(height)} px)</div>;
}`
  },
  vue: {
    index: `<!-- App.vue (Vue 3) — Zero-Unmount <Teleport> view hosting -->
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    title="RedDokia Studio"
    storageKey="studio-layout-v1"
    :views="viewsSchema"
    :defaultLayout="layoutSchema"
  />
</template>`,
    'layoutSchema.ts': SHARED_LAYOUT_SCHEMA_CODE,
    'viewsSchema.ts': `// viewsSchema.ts — 100% identical structure across React, Vue, Svelte & Vanilla
import type { RedDokiaViewSchema } from 'reddokia';
import HierarchyPanel from './HierarchyPanel.vue';
import InspectorPanel from './InspectorPanel.vue';
import ShaderPanel from './ShaderPanel.vue';
import ViewportPanel from './ViewportPanel.vue';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: 'Code2', component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', component: InspectorPanel }
];`,
    panels: `<!-- ViewportPanel.vue (Vue 3 SFC) -->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div>Viewport ({{ Math.round(width) }} × {{ Math.round(height) }} px)</div>
</template>`
  },
  svelte: {
    index: `<!-- App.svelte (Svelte 4 / 5) — Component or use:redDokia Action -->
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from './layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia
  title="RedDokia Studio"
  storageKey="studio-layout-v1"
  views={viewsSchema}
  defaultLayout={layoutSchema}
/>`,
    'layoutSchema.ts': SHARED_LAYOUT_SCHEMA_CODE,
    'viewsSchema.ts': `// viewsSchema.ts — 100% identical structure across React, Vue, Svelte & Vanilla
import type { RedDokiaViewSchema } from 'reddokia';
import HierarchyPanel from './HierarchyPanel.svelte';
import InspectorPanel from './InspectorPanel.svelte';
import ShaderPanel from './ShaderPanel.svelte';
import ViewportPanel from './ViewportPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: 'Frame', component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: 'Code2', component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', component: InspectorPanel }
];`,
    panels: `<!-- ViewportPanel.svelte (Svelte 5 Runes SFC) -->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { width, height }: RedDokiaViewRenderProps = $props();
</script>

<div>Viewport ({Math.round(width)} × {Math.round(height)} px)</div>`
  },
  vanilla: {
    index: `// index.ts (Vanilla TS/JS) — Zero external dependencies
import { createRedDokia } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

const instance = createRedDokia(container, {
  title: 'RedDokia Studio',
  storageKey: 'studio-layout-v1',
  views: viewsSchema,
  defaultLayout: layoutSchema
});`,
    'layoutSchema.ts': SHARED_LAYOUT_SCHEMA_CODE,
    'viewsSchema.ts': SHARED_VIEWS_SCHEMA_CODE,
    panels: `// ViewportPanel.ts (Pure DOM Mount Function)
import type { RedDokiaViewMountHandler } from 'reddokia';

export const ViewportPanel: RedDokiaViewMountHandler = (el, { width, height }) => {
  el.textContent = \`Viewport (\${Math.round(width)} × \${Math.round(height)} px)\`;
  return {
    update: ({ width: w, height: h }) => {
      el.textContent = \`Viewport (\${Math.round(w)} × \${Math.round(h)} px)\`;
    }
  };
};`
  }
};

const QUICKSTART_TAB_IDS: QuickStartTabId[] = [
  'index',
  'layoutSchema.ts',
  'viewsSchema.ts',
  'panels'
];

function getTabLabel(tabId: QuickStartTabId, fw: TargetFramework): string {
  if (tabId === 'index') {
    if (fw === 'react') return 'App.tsx';
    if (fw === 'vue') return 'App.vue';
    if (fw === 'svelte') return 'App.svelte';
    return 'index.ts';
  }
  if (tabId === 'panels') {
    if (fw === 'react') return 'ViewportPanel.tsx';
    if (fw === 'vue') return 'ViewportPanel.vue';
    if (fw === 'svelte') return 'ViewportPanel.svelte';
    return 'ViewportPanel.ts';
  }
  return tabId;
}

export function LandingApp() {
  const [lang, setLang] = useState<LandingLang>(getInitialLang);
  const [demoTheme, setDemoTheme] = useState<'dark' | 'light'>('dark');
  const [activeFw, setActiveFw] = useState<TargetFramework>('react');
  const [activeCodeTab, setActiveCodeTab] =
    useState<QuickStartTabId>('index');
  const [copied, setCopied] = useState(false);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const demoCtrlRef = useRef<RedDokiaController | null>(null);

  const activeSnippetCode = QUICKSTART_FILES[activeFw][activeCodeTab];
  const activeSnippetFilename = getTabLabel(activeCodeTab, activeFw);
  const activeSnippetLang = inferCodeLangFromFilename(activeSnippetFilename);
  const [asyncSnippetTokens, setAsyncSnippetTokens] = useState<
    HighlightedCodeSpan[][] | null
  >(null);

  useEffect(() => {
    const cached = getCachedHighlightedLines(
      activeSnippetCode,
      activeSnippetLang
    );
    if (cached) {
      setAsyncSnippetTokens(cached);
      return;
    }
    let cancelled = false;
    void highlightCodeLines(activeSnippetCode, activeSnippetLang).then(
      tokens => {
        if (!cancelled) {
          setAsyncSnippetTokens(tokens);
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, [activeSnippetCode, activeSnippetLang]);

  const highlightedSnippetLines =
    getCachedHighlightedLines(activeSnippetCode, activeSnippetLang) ??
    asyncSnippetTokens;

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

  const handleCopyInstall = () => {
    navigator.clipboard?.writeText('npm i reddokia').then(() => {
      setCopiedInstall(true);
      window.setTimeout(() => setCopiedInstall(false), 1600);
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
                  ? '프레임워크 중립 도킹 레이아웃 엔진 · React · Vue · Svelte · Vanilla'
                  : 'Universal Docking Layout Engine · React · Vue · Svelte · Vanilla'}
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
                ? '패널을 분할하고 플로팅 창이나 외부 모니터로 분리해도 작업 중인 캔버스와 에디터 상태는 그대로 유지됩니다. 외부 의존성 없는 단일 코어 엔진 위에서 React, Vue, Svelte, Vanilla 어디서든 120fps 워크스페이스를 구축하세요.'
                : 'Split, float, or detach panels to a second monitor without ever losing canvas or editor state. Powered by a zero-dependency core engine with native DX across React, Vue, Svelte, and Vanilla TS.'}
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
              <button
                type="button"
                onClick={handleCopyInstall}
                className="ld-install-pill"
                aria-label="Copy npm install command"
              >
                <Terminal size={14} className="ld-install-prompt" />
                <code>npm i reddokia</code>
                {copiedInstall ? (
                  <Check size={14} className="ld-install-copied" />
                ) : (
                  <Copy size={13} className="ld-install-copy" />
                )}
              </button>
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
                      onClick={() => demoCtrlRef.current?.floatView('viewport-main')}
                      className="ld-mini-btn"
                    >
                      <Maximize2 size={13} />
                      <span>{lang === 'ko' ? '플로팅 분리' : 'Float View'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => demoCtrlRef.current?.toggleEdgeSlot('right-top')}
                      className="ld-mini-btn"
                    >
                      <PanelRight size={13} />
                      <span>{lang === 'ko' ? '인스펙터 토글' : 'Inspector'}</span>
                    </button>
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

        {/* Section: Open Package Entrypoints Strip (Interactive Framework Selector) */}
        <section className="ld-section ld-section-open">
          <div className="ld-container">
            <div className="ld-exports-strip">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setActiveFw('react')}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveFw('react');
                  }
                }}
                className={`ld-export-col ${
                  activeFw === 'react' ? 'ld-export-col-active' : ''
                }`}
              >
                <div className="ld-export-head">
                  <span className="ld-export-logo">
                    <ReactBrandIcon size={38} />
                  </span>
                  <div className="ld-export-meta">
                    <code className="ld-export-pkg">reddokia/react</code>
                    <h3 className="ld-export-title">React 18 / 19</h3>
                  </div>
                </div>
                <p className="ld-export-desc">
                  {lang === 'ko'
                    ? '표준 JSX 함수 컴포넌트를 그대로 패널에 연결하며, 탭을 분할하거나 창을 분리해도 내부 State와 Hooks가 초기화되지 않습니다.'
                    : 'Pass standard JSX components directly as panels—internal state, refs, and hooks stay alive across splits and pop-outs.'}
                </p>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() => setActiveFw('vue')}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveFw('vue');
                  }
                }}
                className={`ld-export-col ${
                  activeFw === 'vue' ? 'ld-export-col-active' : ''
                }`}
              >
                <div className="ld-export-head">
                  <span className="ld-export-logo">
                    <VueBrandIcon size={38} />
                  </span>
                  <div className="ld-export-meta">
                    <code className="ld-export-pkg">reddokia/vue</code>
                    <h3 className="ld-export-title">Vue 3</h3>
                  </div>
                </div>
                <p className="ld-export-desc">
                  {lang === 'ko'
                    ? '<script setup>과 defineProps만으로 .vue SFC 패널을 작성하며, 레이아웃을 자유롭게 재배치해도 반응형 상태가 그대로 유지됩니다.'
                    : 'Author .vue SFC panels with <script setup> and defineProps—reactive state persists seamlessly as panels move.'}
                </p>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() => setActiveFw('svelte')}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveFw('svelte');
                  }
                }}
                className={`ld-export-col ${
                  activeFw === 'svelte' ? 'ld-export-col-active' : ''
                }`}
              >
                <div className="ld-export-head">
                  <span className="ld-export-logo">
                    <SvelteBrandIcon size={38} />
                  </span>
                  <div className="ld-export-meta">
                    <code className="ld-export-pkg">reddokia/svelte</code>
                    <h3 className="ld-export-title">Svelte 4 / 5</h3>
                  </div>
                </div>
                <p className="ld-export-desc">
                  {lang === 'ko'
                    ? '$props() Runes 기반 .svelte 패널과 <RedDokia /> 컴포넌트를 별도의 브릿지 코드 없이 네이티브 문법 그대로 사용합니다.'
                    : 'Use $props() Runes .svelte panels and <RedDokia /> with native Svelte syntax and zero wrapper boilerplate.'}
                </p>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() => setActiveFw('vanilla')}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveFw('vanilla');
                  }
                }}
                className={`ld-export-col ${
                  activeFw === 'vanilla' ? 'ld-export-col-active' : ''
                }`}
              >
                <div className="ld-export-head">
                  <span className="ld-export-logo">
                    <VanillaBrandIcon size={38} />
                  </span>
                  <div className="ld-export-meta">
                    <code className="ld-export-pkg">reddokia</code>
                    <h3 className="ld-export-title">Vanilla TS / JS</h3>
                  </div>
                </div>
                <p className="ld-export-desc">
                  {lang === 'ko'
                    ? '외부 프레임워크 의존성 없이 동작하는 순수 DOM 코어 엔진으로, createRedDokia() 한 줄로 모든 웹 환경에 즉시 마운트합니다.'
                    : 'Zero-dependency pure DOM core engine—mount a full workspace into any web environment with a single createRedDokia() call.'}
                </p>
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
                    ? 'React, Vue, Svelte, Vanilla 어디서든 동일한 layoutSchema.ts와 viewsSchema.ts를 그대로 사용합니다.'
                    : 'Use the exact same layoutSchema.ts and viewsSchema.ts across React, Vue, Svelte, and Vanilla TS.'}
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
                  <ReactBrandIcon size={16} />
                  <span>React</span>
                  <span className="ld-fw-pkg">reddokia/react</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFw === 'vue'}
                  onClick={() => setActiveFw('vue')}
                  className={`ld-fw-btn ${
                    activeFw === 'vue' ? 'ld-fw-btn-active' : ''
                  }`}
                >
                  <VueBrandIcon size={16} />
                  <span>Vue</span>
                  <span className="ld-fw-pkg">reddokia/vue</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFw === 'svelte'}
                  onClick={() => setActiveFw('svelte')}
                  className={`ld-fw-btn ${
                    activeFw === 'svelte' ? 'ld-fw-btn-active' : ''
                  }`}
                >
                  <SvelteBrandIcon size={16} />
                  <span>Svelte</span>
                  <span className="ld-fw-pkg">reddokia/svelte</span>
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
                  <VanillaBrandIcon size={16} />
                  <span>Vanilla</span>
                  <span className="ld-fw-pkg">reddokia</span>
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
                <code>
                  {highlightedSnippetLines
                    ? highlightedSnippetLines.map((lineTokens, lineIdx) => (
                        <React.Fragment key={lineIdx}>
                          {lineTokens.map((tok, tokIdx) => (
                            <span
                              key={tokIdx}
                              style={{
                                color: tok.color || '#E5E9F2',
                                fontStyle:
                                  tok.fontStyle && tok.fontStyle & 1
                                    ? 'italic'
                                    : undefined,
                                fontWeight:
                                  tok.fontStyle && tok.fontStyle & 2
                                    ? 600
                                    : undefined
                              }}
                            >
                              {tok.content}
                            </span>
                          ))}
                          {lineIdx < highlightedSnippetLines.length - 1
                            ? '\n'
                            : null}
                        </React.Fragment>
                      ))
                    : activeSnippetCode}
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* Section: 4 Core Architecture Differentiators */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-arch-header">
              <span className="ld-sub-eyebrow">CORE ARCHITECTURE</span>
              <h2 className="ld-section-title">
                {lang === 'ko'
                  ? '일반 스플릿 뷰를 넘어선 전문가급 워크벤치 엔진'
                  : 'Engineered Beyond Simple Split Views'}
              </h2>
            </div>

            <div className="ld-arch-grid">
              <div className="ld-arch-item">
                <div className="ld-arch-top">
                  <span className="ld-arch-icon">
                    <Layers size={18} />
                  </span>
                  <span className="ld-arch-tag">ZERO-UNMOUNT PORTALS</span>
                </div>
                <h3 className="ld-arch-title">
                  {lang === 'ko'
                    ? '뷰 상태 & WebGL 컨텍스트 영구 보존'
                    : 'Persistent View & Canvas State'}
                </h3>
                <p className="ld-arch-desc">
                  {lang === 'ko'
                    ? '탭을 분할하거나 플로팅 창으로 이동해도 실제 DOM 노드를 언마운트하지 않고 리페어런팅하여 WebGPU/Three.js 캔버스와 에디터 상태를 100% 보존합니다.'
                    : 'DOM nodes are reparented rather than unmounted across splits and floats—preserving WebGPU/Three.js contexts and editor state.'}
                </p>
              </div>

              <div className="ld-arch-item">
                <div className="ld-arch-top">
                  <span className="ld-arch-icon">
                    <ExternalLink size={18} />
                  </span>
                  <span className="ld-arch-tag">MULTI-MONITOR POP-OUT</span>
                </div>
                <h3 className="ld-arch-title">
                  {lang === 'ko'
                    ? '세컨드 모니터 네이티브 창 분리'
                    : 'Native Multi-Monitor Pop-Outs'}
                </h3>
                <p className="ld-arch-desc">
                  {lang === 'ko'
                    ? '단일 API 호출이나 탭 드래그만으로 패널을 브라우저 외부 OS 윈도우(window.open)로 분리하고, 스타일시트 동기화 및 닫기 시 원위치 자동 복귀를 지원합니다.'
                    : 'Detach any panel into a native OS browser window (window.open) with automatic stylesheet mirroring and seamless re-docking.'}
                </p>
              </div>

              <div className="ld-arch-item">
                <div className="ld-arch-top">
                  <span className="ld-arch-icon">
                    <PanelRight size={18} />
                  </span>
                  <span className="ld-arch-tag">5-SLOT WORKBENCH SHELL</span>
                </div>
                <h3 className="ld-arch-title">
                  {lang === 'ko'
                    ? '외곽 5-슬롯 도킹 & 슬라이드 드로어'
                    : '5-Slot Edge Docking & Drawers'}
                </h3>
                <p className="ld-arch-desc">
                  {lang === 'ko'
                    ? '좌·우·하단 5개 외곽 엣지 슬롯, 오버레이 슬라이드 드로어, 중앙 작업 영역(Center Stage) 보호 제약으로 흔들림 없는 IDE 레이아웃을 구성합니다.'
                    : '5 perimeter edge slots, slide-over drawers, and protected Center Stage constraints deliver rock-solid IDE and studio shells.'}
                </p>
              </div>

              <div className="ld-arch-item">
                <div className="ld-arch-top">
                  <span className="ld-arch-icon">
                    <History size={18} />
                  </span>
                  <span className="ld-arch-tag">TIME MACHINE & SNAPSHOTS</span>
                </div>
                <h3 className="ld-arch-title">
                  {lang === 'ko'
                    ? '50단계 타임머신 & JSON 스냅샷'
                    : '50-Step Time Machine & Snapshots'}
                </h3>
                <p className="ld-arch-desc">
                  {lang === 'ko'
                    ? '모든 도킹·리사이즈 이력을 추적하는 50단계 Undo/Redo 타임머신과 버전 호환 JSON 스냅샷으로 사용자 맞춤형 워크스페이스를 완벽히 저장·복원합니다.'
                    : '50-step layout Undo/Redo history and versioned JSON snapshots let users save, restore, and share custom workspace layouts.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Editorial Index for Showcases & 30-Step Guide (Box-Free Hairline Layout) */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-editorial-layout">
              <div className="ld-editorial-aside">
                <span className="ld-sub-eyebrow">LIVE PLAYGROUND</span>
                <h2 className="ld-section-title">
                  {lang === 'ko'
                    ? '실전 쇼케이스 & 30단계 가이드'
                    : 'Showcases & 30-Step Guide'}
                </h2>
                <p className="ld-section-desc">
                  {lang === 'ko'
                    ? '완성형 애플리케이션 데모 2종과 6개 트랙(30단계) 기능 예제를 브라우저에서 직접 조작하고 전체 4-File 소스를 확인하세요.'
                    : 'Run complete production demos and 30 focused feature steps with live controls and full 4-File source code.'}
                </p>
                <a href={examplesUrl} className="ld-editorial-cta">
                  <span>
                    {lang === 'ko'
                      ? '플레이그라운드 전체 열기'
                      : 'Open Full Playground'}
                  </span>
                  <ArrowRight size={15} />
                </a>
              </div>

              <div className="ld-editorial-list">
                <div className="ld-index-group-label">
                  {lang === 'ko' ? 'PRODUCTION SHOWCASES' : 'PRODUCTION SHOWCASES'}
                </div>

                <a
                  href={`${examplesUrl}#showcase-webgpu-studio`}
                  className="ld-index-row ld-index-row-featured"
                >
                  <span className="ld-index-num">3D</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko'
                        ? 'WebGPU 3D & 셰이더 스튜디오'
                        : 'WebGPU 3D & Shader Studio'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? 'Zero-Unmount 실시간 3D 뷰포트, 플로팅 셰이더 창, 슬라이드 오버 에셋 드로어'
                        : 'Persistent 3D viewport, floating shader window, and slide-over asset drawer'}
                    </span>
                  </div>
                  <ArrowRight size={16} className="ld-index-arrow" />
                </a>

                <a
                  href={`${examplesUrl}#showcase-ai-ide`}
                  className="ld-index-row ld-index-row-featured"
                >
                  <span className="ld-index-num">IDE</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko'
                        ? 'AI 코드 에디터 워크벤치'
                        : 'AI Code Editor Workbench'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '프리뷰 탭 자동 승격, 미저장 닫기 보호(Close Guard), 우측 AI 드로어, Undo/Redo'
                        : 'Preview tabs, dirty close guards, overlay AI assistant, and layout Undo/Redo'}
                    </span>
                  </div>
                  <ArrowRight size={16} className="ld-index-arrow" />
                </a>

                <div className="ld-index-group-label" style={{ marginTop: 28 }}>
                  {lang === 'ko'
                    ? '30-STEP CURRICULUM (6 TRACKS)'
                    : '30-STEP CURRICULUM (6 TRACKS)'}
                </div>

                <a
                  href={`${examplesUrl}#step01-quickstart`}
                  className="ld-index-row"
                >
                  <span className="ld-index-num">01–05</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko'
                        ? '코어 그리드 & 레이아웃 제약'
                        : 'Core Grid & Constraints'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? 'Quickstart, 수평·수직 다중 분할, 최소/최대 크기 고정 제약, 중앙 작업 영역 보호'
                        : 'Quickstart, H/V splits, min/max & fixed constraints, protected center stage'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>

                <a
                  href={`${examplesUrl}#step06-edge-slots`}
                  className="ld-index-row"
                >
                  <span className="ld-index-num">06–10</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko'
                        ? '워크벤치 쉘 & 슬라이드 드로어'
                        : 'Workbench Shell & Drawers'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '5-Slot 외곽 도킹, 오버레이 드로어 전환, 헤더 숨김·잠금, 커맨드 팔레트(Ctrl+K)'
                        : '5-slot edge docking, slide-over drawers, headerless/locked groups, Ctrl+K palette'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>

                <a
                  href={`${examplesUrl}#step11-compass-docking`}
                  className="ld-index-row"
                >
                  <span className="ld-index-num">11–15</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko'
                        ? '5방향 나침반 도킹 & 탭 생명주기'
                        : 'Compass Docking & Tab Lifecycle'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '5방향 드롭 가이드, 프리뷰 탭 승격, 더블클릭 이름 변경, 핀 고정, Dirty 배지'
                        : '5-zone compass targets, preview tabs, inline rename, pinned tabs, dirty badges'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>

                <a
                  href={`${examplesUrl}#step16-close-guard`}
                  className="ld-index-row"
                >
                  <span className="ld-index-num">16–20</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko'
                        ? '닫기 가드 · 커스텀 탭 & 외부 컨트롤러'
                        : 'Close Guard, Custom Tabs & Controller API'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '비동기 닫기 방지, 대량 닫기 & MRU 포커스, 커스텀 탭 렌더링, 프로그래밍 제어'
                        : 'Async close guard, bulk close & MRU focus, custom tab renderer, external API'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>

                <a
                  href={`${examplesUrl}#step21-dynamic-views`}
                  className="ld-index-row"
                >
                  <span className="ld-index-num">21–25</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko'
                        ? 'Zero-Unmount · 플로팅 창 & 멀티 모니터 팝아웃'
                        : 'Zero-Unmount, Floating Windows & Multi-Monitor'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '동적 뷰 등록, 뷰 인스턴스 보존, 플로팅 레이어, 세컨드 모니터 분리(window.open)'
                        : 'Dynamic views, persistent DOM host, floating windows, window.open pop-outs'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>

                <a
                  href={`${examplesUrl}#step26-json-snapshot`}
                  className="ld-index-row"
                >
                  <span className="ld-index-num">26–30</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko'
                        ? 'JSON 스냅샷 · 50단계 타임머신 & 반응형'
                        : 'JSON Snapshots, Time Machine & Responsive A11y'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '레이아웃 직렬화, 50단계 Undo/Redo, 좁은 화면 자동 축소, 테마·다국어, 키보드 리사이징'
                        : 'Snapshot serialization, 50-step Undo/Redo, auto-collapse, themes/i18n, keyboard A11y'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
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
