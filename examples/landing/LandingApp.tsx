import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  ExternalLink,
  History,
  Layers,
  Maximize2,
  PanelRight,
  Play,
  RotateCcw,
  SunMoon,
  Terminal
} from 'lucide-react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaLayoutSchema,
  type RedDokiaSlotRenderProps,
  type RedDokiaTopBarMenu,
  type RedDokiaViewRenderProps,
  type RedDokiaViewSchema
} from 'reddokia/react';
import { RedDokiaLogo, RedDokiaMark } from '../common/RedDokiaLogo';
import pkg from '../../package.json';
import {
  getCachedHighlightedLines,
  highlightCodeLines,
  inferCodeLangFromFilename,
  type HighlightedCodeSpan
} from '../common/syntaxHighlighter';

type LandingLang = 'ko' | 'en';
type TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';
type QuickStartTabId = 'index' | 'layoutSchema.ts' | 'viewsSchema.ts' | 'panels';
type ReparentStageMode = 'docked' | 'floating' | 'popout';
type EdgeSlotKey =
  | 'leftTop'
  | 'leftBottom'
  | 'rightTop'
  | 'rightBottom'
  | 'bottomLeft'
  | 'bottomRight';

const EDGE_SLOT_KEYS: EdgeSlotKey[] = [
  'leftTop',
  'leftBottom',
  'rightTop',
  'rightBottom',
  'bottomLeft',
  'bottomRight'
];

const DEFAULT_EDGE_SLOTS: Record<EdgeSlotKey, boolean> = {
  leftTop: true,
  leftBottom: false,
  rightTop: true,
  rightBottom: false,
  bottomLeft: true,
  bottomRight: false
};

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

const GitHubBrandIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.649.5.5 5.649.5 12c0 5.084 3.297 9.395 7.868 10.916.575.107.786-.25.786-.554 0-.274-.01-1.182-.016-2.144-3.2.695-3.876-1.36-3.876-1.36-.523-1.329-1.278-1.682-1.278-1.682-1.044-.714.079-.7.079-.7 1.155.082 1.763 1.186 1.763 1.186 1.026 1.759 2.692 1.251 3.349.956.104-.743.401-1.251.73-1.538-2.555-.291-5.242-1.278-5.242-5.686 0-1.256.449-2.283 1.185-3.088-.119-.29-.513-1.461.112-3.046 0 0 .966-.309 3.166 1.18a10.99 10.99 0 0 1 2.884-.388c.978.005 1.964.132 2.884.388 2.198-1.489 3.163-1.18 3.163-1.18.627 1.585.233 2.756.114 3.046.738.805 1.184 1.832 1.184 3.088 0 4.419-2.691 5.392-5.254 5.677.413.356.781 1.057.781 2.131 0 1.539-.014 2.778-.014 3.157 0 .307.207.666.792.553C20.207 21.391 23.5 17.081 23.5 12 23.5 5.649 18.351.5 12 .5z" />
  </svg>
);

const LandingLangContext = createContext<LandingLang>('en');

const PG_LANG_STORAGE_KEY = 'reddokia-pg-lang';

function getInitialLang(): LandingLang {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(PG_LANG_STORAGE_KEY);
    if (saved === 'ko' || saved === 'en') return saved;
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

const DEMO_PANEL_ROOT_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  overflow: 'auto',
  backgroundColor: 'var(--rd-contents-bg)',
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
  color: 'var(--rd-accent-secondary)',
  backgroundColor: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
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

interface DemoStudioState {
  selectedId: 'orb' | 'rings' | 'grid' | 'light';
  accent: string;
  scale: number;
  speed: number;
  showGrid: boolean;
  note: string;
}

const DEFAULT_STUDIO_STATE: DemoStudioState = {
  selectedId: 'orb',
  accent: '#3574f0',
  scale: 1,
  speed: 1,
  showGrid: true,
  note: `// Try editing this text, then drag this tab to split or float!\nexport const layout = {\n  contents: ['viewport-main', 'shader-preview'],\n};`,
};

const DemoStudioContext = createContext<{
  state: DemoStudioState;
  patch: (next: Partial<DemoStudioState>) => void;
  reset: () => void;
  toggleTheme: () => void;
}>({
  state: DEFAULT_STUDIO_STATE,
  patch: () => {},
  reset: () => {},
  toggleTheme: () => {},
});

const STUDIO_NODES: Array<{
  id: DemoStudioState['selectedId'];
  label: string;
  tag: string;
}> = [
  { id: 'orb', label: 'Orb Core', tag: 'MESH' },
  { id: 'rings', label: 'Orbit Rings', tag: 'GEO' },
  { id: 'grid', label: 'Grid Floor', tag: 'STAGE' },
  { id: 'light', label: 'Key Light', tag: 'LIGHT' },
];

const STUDIO_SWATCHES = ['#3574f0', '#10b981', '#ff5a4e', '#a855f7'];

const SceneTreePreviewPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const lang = useContext(LandingLangContext);
  const { state, patch } = useContext(DemoStudioContext);

  return (
    <div style={DEMO_TOOL_ROOT_STYLE}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={DEMO_PILL_STYLE}>SCENE TREE</span>
        <span style={{ fontSize: 11, color: 'var(--rd-text-muted)', fontFamily: 'var(--rd-font-mono)' }}>
          4 nodes
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {STUDIO_NODES.map(node => {
          const active = state.selectedId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => patch({ selectedId: node.id })}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '7px 10px',
                borderRadius: 7,
                border: active
                  ? `1px solid ${state.accent}`
                  : '1px solid var(--rd-border)',
                backgroundColor: active
                  ? 'color-mix(in srgb, var(--rd-accent) 14%, transparent)'
                  : 'var(--rd-group-header-bg)',
                color: 'var(--rd-text-main)',
                fontSize: 12.5,
                fontWeight: active ? 700 : 500,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    backgroundColor: active ? state.accent : 'var(--rd-text-muted)',
                  }}
                />
                {node.label}
              </span>
              <span
                style={{
                  fontFamily: 'var(--rd-font-mono)',
                  fontSize: 10,
                  opacity: 0.65,
                }}
              >
                {node.tag}
              </span>
            </button>
          );
        })}
      </div>
      <div style={{ ...DEMO_BTN_ROW_STYLE, marginTop: 'auto' }}>
        <button
          type="button"
          style={{ ...DEMO_ACTION_BTN_STYLE, width: '100%' }}
          onClick={() => controller.openView('shader-preview')}
        >
          {lang === 'ko' ? '코드 메모 탭 열기' : 'Focus Scratchpad'}
        </button>
      </div>
    </div>
  );
};

const ViewportKeepAlivePanel: React.FC<RedDokiaViewRenderProps> = ({
  width,
  height
}) => {
  const lang = useContext(LandingLangContext);
  const { state } = useContext(DemoStudioContext);
  const [ticks, setTicks] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTicks(v => v + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const orbitDuration = state.speed > 0 ? `${(10 / state.speed).toFixed(2)}s` : '0s';
  const activeNode = STUDIO_NODES.find(n => n.id === state.selectedId);

  return (
    <div
      style={{
        ...DEMO_PANEL_ROOT_STYLE,
        padding: 14,
        gap: 10,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <span style={DEMO_PILL_STYLE}>
          {Math.round(width)} × {Math.round(height)} px · {ticks}s
        </span>
        <span
          style={{
            fontFamily: 'var(--rd-font-mono)',
            fontSize: 11.5,
            color: 'var(--rd-text-muted)',
          }}
        >
          {lang === 'ko' ? '선택:' : 'Selected:'}{' '}
          <strong style={{ color: state.accent }}>{activeNode?.label}</strong>
        </span>
      </div>

      <div
        className="ld-studio-stage"
        style={{
          flex: 1,
          minHeight: 0,
          borderRadius: 10,
          border: '1px solid var(--rd-border)',
          backgroundImage: state.showGrid
            ? 'radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--rd-accent) 10%, transparent), transparent 68%), linear-gradient(var(--rd-border) 1px, transparent 1px), linear-gradient(90deg, var(--rd-border) 1px, transparent 1px)'
            : 'radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--rd-accent) 10%, transparent), transparent 68%)',
          backgroundSize: state.showGrid ? '100% 100%, 26px 26px, 26px 26px' : '100% 100%',
          display: 'grid',
          placeItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <svg
          width="170"
          height="170"
          viewBox="0 0 170 170"
          style={{
            transform: `scale(${state.scale})`,
            transition: 'transform 0.16s ease',
            overflow: 'visible',
          }}
          aria-hidden="true"
        >
          <g
            className="ld-studio-orbit"
            style={{
              animationDuration: orbitDuration,
              animationPlayState: state.speed === 0 ? 'paused' : 'running',
            }}
          >
            <ellipse
              cx="85"
              cy="85"
              rx="66"
              ry="26"
              fill="none"
              stroke={state.accent}
              strokeOpacity={state.selectedId === 'rings' ? 0.95 : 0.45}
              strokeWidth={state.selectedId === 'rings' ? 2.4 : 1.5}
              transform="rotate(-24 85 85)"
            />
            <ellipse
              cx="85"
              cy="85"
              rx="66"
              ry="26"
              fill="none"
              stroke={state.accent}
              strokeOpacity={state.selectedId === 'rings' ? 0.85 : 0.35}
              strokeWidth={state.selectedId === 'rings' ? 2.2 : 1.2}
              transform="rotate(32 85 85)"
            />
            <circle cx="145" cy="60" r="5" fill={state.accent} />
          </g>
          <circle
            cx="85"
            cy="85"
            r={state.selectedId === 'orb' ? 30 : 26}
            fill={state.accent}
            fillOpacity="0.22"
            stroke={state.accent}
            strokeWidth={state.selectedId === 'orb' ? 2.5 : 1.8}
          />
          <circle
            cx="77"
            cy="77"
            r="7"
            fill="#FFFFFF"
            fillOpacity={state.selectedId === 'light' ? 0.85 : 0.38}
          />
        </svg>
      </div>

      <div style={{ fontSize: 12, color: 'var(--rd-text-muted)', textAlign: 'center' }}>
        {lang === 'ko'
          ? '우측 인스펙터에서 색상·크기·속도를 바꾸거나, 이 탭을 플로팅·팝아웃해도 상태가 유지됩니다.'
          : 'Adjust color, scale, or speed in Inspector—or float/pop-out this tab without losing state.'}
      </div>
    </div>
  );
};

const ShaderPreviewPanel: React.FC<RedDokiaViewRenderProps> = () => {
  const lang = useContext(LandingLangContext);
  const { state, patch } = useContext(DemoStudioContext);

  return (
    <div style={{ ...DEMO_PANEL_ROOT_STYLE, padding: 14, gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={DEMO_PILL_STYLE}>SCRATCHPAD</span>
        <span style={{ fontSize: 11.5, color: 'var(--rd-text-muted)' }}>
          {lang === 'ko' ? '분할·플로팅 시 입력 내용 유지' : 'Input preserved on split/float'}
        </span>
      </div>
      <textarea
        value={state.note}
        onChange={e => patch({ note: e.target.value })}
        spellCheck={false}
        style={{
          flex: 1,
          minHeight: 0,
          width: '100%',
          resize: 'none',
          padding: 12,
          borderRadius: 8,
          border: '1px solid var(--rd-border)',
          backgroundColor: 'var(--rd-panel-bg)',
          color: 'var(--rd-text-main)',
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 12.5,
          lineHeight: 1.6,
          outline: 'none',
        }}
      />
    </div>
  );
};

const InspectorPreviewPanel: React.FC<RedDokiaViewRenderProps> = () => {
  const lang = useContext(LandingLangContext);
  const { state, patch, reset } = useContext(DemoStudioContext);
  const activeNode = STUDIO_NODES.find(n => n.id === state.selectedId);

  return (
    <div style={DEMO_TOOL_ROOT_STYLE}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={DEMO_PILL_STYLE}>INSPECTOR</span>
        <span style={{ fontSize: 11.5, fontFamily: 'var(--rd-font-mono)', color: state.accent, fontWeight: 700 }}>
          {activeNode?.label}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: 11.5, color: 'var(--rd-text-muted)', fontWeight: 600 }}>
            {lang === 'ko' ? '강조 색상' : 'Accent Color'}
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            {STUDIO_SWATCHES.map(color => (
              <button
                key={color}
                type="button"
                aria-label={`Color ${color}`}
                onClick={() => patch({ accent: color })}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: color,
                  border:
                    state.accent === color
                      ? '2px solid #FFFFFF'
                      : '2px solid transparent',
                  boxShadow:
                    state.accent === color ? `0 0 0 2px ${color}` : 'none',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--rd-text-muted)' }}>
          <span style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>{lang === 'ko' ? '스케일' : 'Scale'}</span>
            <strong style={{ color: 'var(--rd-text-main)', fontFamily: 'var(--rd-font-mono)' }}>
              {Math.round(state.scale * 100)}%
            </strong>
          </span>
          <input
            type="range"
            min={0.6}
            max={1.35}
            step={0.05}
            value={state.scale}
            onChange={e => patch({ scale: Number(e.target.value) })}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--rd-text-muted)' }}>
          <span style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>{lang === 'ko' ? '회전 속도' : 'Orbit Speed'}</span>
            <strong style={{ color: 'var(--rd-text-main)', fontFamily: 'var(--rd-font-mono)' }}>
              {state.speed.toFixed(1)}x
            </strong>
          </span>
          <input
            type="range"
            min={0}
            max={3}
            step={0.2}
            value={state.speed}
            onChange={e => patch({ speed: Number(e.target.value) })}
          />
        </label>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12.5,
            color: 'var(--rd-text-main)',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={state.showGrid}
            onChange={e => patch({ showGrid: e.target.checked })}
          />
          <span>{lang === 'ko' ? '배경 그리드 표시' : 'Show Stage Grid'}</span>
        </label>
      </div>

      <div style={{ ...DEMO_BTN_ROW_STYLE, marginTop: 'auto' }}>
        <button
          type="button"
          style={{ ...DEMO_ACTION_BTN_STYLE, width: '100%' }}
          onClick={reset}
        >
          {lang === 'ko' ? '속성 초기화' : 'Reset Properties'}
        </button>
      </div>
    </div>
  );
};

const DEMO_TOPBAR_BTN_STYLE: React.CSSProperties = {
  height: 24,
  padding: '0 8px',
  borderRadius: 5,
  border: '1px solid var(--rd-border)',
  backgroundColor: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 11.5,
  fontWeight: 600,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

const DemoTopBarRight: React.FC<RedDokiaSlotRenderProps> = ({
  controller,
  layoutState,
}) => {
  const lang = useContext(LandingLangContext);
  const { toggleTheme } = useContext(DemoStudioContext);
  const isDark = layoutState.themeId !== 'light';

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <button
        type="button"
        style={DEMO_TOPBAR_BTN_STYLE}
        onClick={() => controller.floatView('viewport-main')}
      >
        <Maximize2 size={12} />
        <span>{lang === 'ko' ? '플로팅 분리' : 'Float'}</span>
      </button>
      <button
        type="button"
        style={DEMO_TOPBAR_BTN_STYLE}
        onClick={() => controller.popoutView('viewport-main')}
      >
        <ExternalLink size={12} />
        <span>{lang === 'ko' ? '팝아웃' : 'Pop-out'}</span>
      </button>
      <button
        type="button"
        style={DEMO_TOPBAR_BTN_STYLE}
        onClick={() => controller.toggleEdgeSlot('right-top')}
      >
        <PanelRight size={12} />
        <span>{lang === 'ko' ? '인스펙터' : 'Inspector'}</span>
      </button>
      <button
        type="button"
        style={DEMO_TOPBAR_BTN_STYLE}
        onClick={toggleTheme}
      >
        <SunMoon size={12} />
        <span>{isDark ? 'Light' : 'Dark'}</span>
      </button>
      <button
        type="button"
        style={DEMO_TOPBAR_BTN_STYLE}
        onClick={() => controller.resetLayout()}
      >
        <RotateCcw size={12} />
        <span>Reset</span>
      </button>
    </div>
  );
};

const DemoStatusBarLeft: React.FC<RedDokiaSlotRenderProps> = () => {
  const lang = useContext(LandingLangContext);
  const { state } = useContext(DemoStudioContext);
  const activeNode =
    STUDIO_NODES.find(node => node.id === state.selectedId) ?? STUDIO_NODES[0];

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        fontSize: 11.5,
        color: 'var(--rd-text-muted)',
      }}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--rd-text-main)', fontWeight: 600 }}>
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            backgroundColor: '#34D399',
            boxShadow: '0 0 6px rgba(52, 211, 153, 0.7)',
          }}
        />
        <span>{activeNode.label}</span>
      </span>
      <span style={{ opacity: 0.45 }}>|</span>
      <span style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 11 }}>
        {Math.round(state.scale * 100)}% · {state.speed.toFixed(1)}x
      </span>
      <span style={{ opacity: 0.45 }}>|</span>
      <span>
        {lang === 'ko'
          ? '탭을 드래그해 분할하거나 경계선을 조절해 보세요'
          : 'Drag any tab to dock or split panels'}
      </span>
    </div>
  );
};

const DemoStatusBarRight: React.FC<RedDokiaSlotRenderProps> = ({
  layoutState,
}) => {
  const isLight = layoutState.themeId === 'light';
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        fontFamily: 'var(--rd-font-mono)',
        fontSize: 11,
        color: 'var(--rd-text-muted)',
      }}
    >
      <span>Theme: {isLight ? 'Light' : 'Dark'}</span>
      <span style={{ opacity: 0.45 }}>·</span>
      <span>0 Unmounts</span>
    </div>
  );
};

const LANDING_DEMO_TOP_BAR_MENUS: RedDokiaTopBarMenu[] = [
  {
    label: 'View',
    items: [
      {
        label: 'Float Live Stage',
        action: ctrl => ctrl.floatView('viewport-main'),
      },
      {
        label: 'Pop-out Live Stage',
        action: ctrl => ctrl.popoutView('viewport-main'),
      },
      {
        label: 'Toggle Scene Tree',
        dividerBefore: true,
        action: ctrl => ctrl.toggleEdgeSlot('left-top'),
      },
      {
        label: 'Toggle Inspector',
        action: ctrl => ctrl.toggleEdgeSlot('right-top'),
      },
      {
        label: 'Reset Layout',
        dividerBefore: true,
        action: ctrl => ctrl.resetLayout(),
      },
    ],
  },
];

const LANDING_DEMO_LAYOUT: RedDokiaLayoutSchema = {
  topBar: {
    logoText: 'RD',
    title: 'RedDokia Studio',
    menus: LANDING_DEMO_TOP_BAR_MENUS,
    right: DemoTopBarRight,
  },
  leftTopEdgeBar: {
    id: 'ld-left',
    size: 230,
    minWidth: 180,
    children: ['scene-tree']
  },
  contents: {
    id: 'ld-center',
    size: 620,
    children: ['viewport-main', 'shader-preview']
  },
  rightTopEdgeBar: {
    id: 'ld-right',
    size: 250,
    minWidth: 190,
    children: ['inspector-prop']
  },
  statusBar: {
    left: DemoStatusBarLeft,
    right: DemoStatusBarRight,
  },
};

const LANDING_DEMO_VIEWS: RedDokiaViewSchema[] = [
  {
    id: 'scene-tree',
    title: 'Scene Tree',
    icon: 'Layers',
    component: SceneTreePreviewPanel
  },
  {
    id: 'viewport-main',
    title: 'Live Stage',
    icon: 'Layout',
    badge: 'LIVE',
    component: ViewportKeepAlivePanel
  },
  {
    id: 'shader-preview',
    title: 'Scratchpad',
    icon: 'Terminal',
    component: ShaderPreviewPanel
  },
  {
    id: 'inspector-prop',
    title: 'Inspector',
    icon: 'Columns',
    component: InspectorPreviewPanel
  }
];

const SHARED_LAYOUT_SCHEMA_CODE = `// layoutSchema.ts — 100% identical across React, Vue, Svelte & Vanilla
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: { size: 250, children: ['hierarchy'] },
  contents: ['viewport', 'shader'],
  rightTopEdgeBar: { size: 280, children: ['inspector'] }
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
      layout={layoutSchema}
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
    :layout="layoutSchema"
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
    index: `<!-- App.svelte (Svelte 5) — Component or use:redDokia Action -->
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from './layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia
  title="RedDokia Studio"
  storageKey="studio-layout-v1"
  views={viewsSchema}
  layout={layoutSchema}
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
import { RedDokia } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

const instance = new RedDokia(container, {
  title: 'RedDokia Studio',
  storageKey: 'studio-layout-v1',
  views: viewsSchema,
  layout: layoutSchema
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
  const [studioState, setStudioState] = useState<DemoStudioState>(DEFAULT_STUDIO_STATE);
  const [previewTall, setPreviewTall] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );
  const [reparentMode, setReparentMode] = useState<ReparentStageMode>('docked');
  const [edgeSlots, setEdgeSlots] =
    useState<Record<EdgeSlotKey, boolean>>(DEFAULT_EDGE_SLOTS);
  const [copied, setCopied] = useState(false);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const demoCtrlRef = useRef<RedDokiaController | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (event: MediaQueryListEvent) =>
      setIsMobileViewport(event.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleEdgeSlot = (slot: EdgeSlotKey) =>
    setEdgeSlots(prev => ({ ...prev, [slot]: !prev[slot] }));

  const installCommand = 'npm install reddokia';
  const patchStudio = (next: Partial<DemoStudioState>) =>
    setStudioState(prev => ({ ...prev, ...next }));
  const resetStudio = () => setStudioState(DEFAULT_STUDIO_STATE);

  const sharedSchemaCode = QUICKSTART_FILES[activeFw]['layoutSchema.ts'];
  const [asyncSharedTokens, setAsyncSharedTokens] = useState<
    HighlightedCodeSpan[][] | null
  >(null);

  useEffect(() => {
    const cached = getCachedHighlightedLines(sharedSchemaCode, 'typescript');
    if (cached) {
      setAsyncSharedTokens(cached);
      return;
    }
    let cancelled = false;
    void highlightCodeLines(sharedSchemaCode, 'typescript').then(tokens => {
      if (!cancelled) setAsyncSharedTokens(tokens);
    });
    return () => {
      cancelled = true;
    };
  }, [sharedSchemaCode]);

  const highlightedSharedLines =
    getCachedHighlightedLines(sharedSchemaCode, 'typescript') ??
    asyncSharedTokens;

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
    navigator.clipboard?.writeText(installCommand).then(() => {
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
              <RedDokiaMark size={24} />
              <RedDokiaLogo height={24} />
            </a>
            <span className="ld-version-pill">v{pkg.version}</span>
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
              aria-label="GitHub Repository"
              title="GitHub"
            >
              <GitHubBrandIcon size={17} />
            </a>
          </nav>
        </div>
      </header>

      <main>

        <section className="ld-hero">
          <div className="ld-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1 className="ld-hero-title">
              {lang === 'ko' ? (
                <>
                  웹 IDE급 도킹 워크벤치,
                  <br />
                  <span className="ld-hero-accent">모든 프레임워크에서</span>
                </>
              ) : (
                <>
                  IDE-Grade Docking Workspaces
                  <br />
                  <span className="ld-hero-accent">for Every Framework.</span>
                </>
              )}
            </h1>

            <p className="ld-hero-lead">
              {lang === 'ko'
                ? 'React 18/19 · Vue 3 · Svelte 5 · Vanilla TS 어디서든 단일 스키마로 도킹·플로팅·팝아웃·6슬롯 IDE 쉘을 구축하세요. 패널을 분할하고 옮겨도 캔버스와 에디터 상태가 그대로 유지됩니다.'
                : 'Build docking, floating windows, OS pop-outs, and 6-slot EdgeBars across React, Vue 3, Svelte 5, and Vanilla TS—from a single schema that never unmounts your panels.'}
            </p>

            <div className="ld-cta-row">
              <a href={examplesUrl} className="ld-btn-primary">
                <span>
                  {lang === 'ko'
                    ? '라이브 튜토리얼 열기'
                    : 'Open Live Tutorials'}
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

            <div className="ld-install-bar">
              <button
                type="button"
                onClick={handleCopyInstall}
                className="ld-install-cmd"
                aria-label="Copy npm install command"
              >
                <Terminal size={14} className="ld-install-prompt" />
                <code>{installCommand}</code>
                {copiedInstall ? (
                  <Check size={14} className="ld-install-copied" />
                ) : (
                  <Copy size={13} className="ld-install-copy" />
                )}
              </button>
            </div>

            <div className="ld-trust-strip" aria-label="Key technical specifications">
              <span className="ld-trust-item">
                <strong>0</strong> Dependencies
              </span>
              <span className="ld-trust-sep" aria-hidden="true">·</span>
              <span className="ld-trust-item">
                <strong>~50 kB</strong> gzip
              </span>
              <span className="ld-trust-sep" aria-hidden="true">·</span>
              <span className="ld-trust-item">
                <strong>4</strong> Frameworks
              </span>
            </div>
          </div>
        </section>

        <section className="ld-preview-section">
          <div className="ld-container">
            {isMobileViewport ? (
              <div className="ld-mobile-preview-card">
                <div className="ld-mobile-ide-mock" aria-hidden="true">
                  <div className="ld-mobile-ide-top">
                    <span className="ld-mobile-ide-logo">RD</span>
                    <span>RedDokia Studio</span>
                    <span className="ld-mobile-ide-pill">0 Unmounts</span>
                  </div>
                  <div className="ld-mobile-ide-body">
                    <div className="ld-mobile-ide-side">Scene</div>
                    <div className="ld-mobile-ide-stage">
                      <span className="ld-mobile-ide-orb" />
                      <span>Live Stage</span>
                    </div>
                    <div className="ld-mobile-ide-side">Props</div>
                  </div>
                  <div className="ld-mobile-ide-status">
                    <span>Orb Core · 100%</span>
                    <span>Dark / Light</span>
                  </div>
                </div>

                <div className="ld-mobile-preview-copy">
                  <span className="ld-sub-eyebrow">DESKTOP INTERACTIVE DEMO</span>
                  <h2 className="ld-mobile-preview-title">
                    {lang === 'ko'
                      ? '데스크톱에서 직접 조작해 보세요'
                      : 'Try the Live Workbench on Desktop'}
                  </h2>
                  <p className="ld-mobile-preview-desc">
                    {lang === 'ko'
                      ? '드래그 탭 분할, 플로팅 창 분리, 멀티 모니터 OS 팝아웃과 6슬롯 EdgeBar는 데스크톱 브라우저에서 바로 체험할 수 있습니다.'
                      : 'Drag-to-split tabs, floating windows, multi-monitor OS pop-outs, and 6-slot EdgeBars are best experienced on a desktop browser.'}
                  </p>
                  <div className="ld-mobile-preview-actions">
                    <a href={docsUrl} className="ld-btn-secondary">
                      <BookOpen size={15} />
                      <span>{lang === 'ko' ? '문서 먼저 보기' : 'Read Docs'}</span>
                    </a>
                    <a
                      href="https://github.com/redcamel/RedDokia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ld-btn-secondary"
                    >
                      <GitHubBrandIcon size={15} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="ld-preview-stage">
                <div className="ld-preview-shell" data-theme={demoTheme}>
                  <div className={`ld-preview-canvas ${previewTall ? 'ld-preview-canvas-tall' : ''}`}>
                    <LandingLangContext.Provider value={lang}>
                      <DemoStudioContext.Provider
                        value={{
                          state: studioState,
                          patch: patchStudio,
                          reset: resetStudio,
                          toggleTheme: toggleDemoTheme,
                        }}
                      >
                        <RedDokia
                          ref={demoCtrlRef}
                          locale={lang}
                          theme={demoTheme}
                          views={LANDING_DEMO_VIEWS}
                          layout={LANDING_DEMO_LAYOUT}
                        />
                      </DemoStudioContext.Provider>
                    </LandingLangContext.Provider>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreviewTall(v => !v)}
                    className={`ld-preview-expand-bar ${previewTall ? 'ld-preview-expand-bar-active' : ''}`}
                    aria-expanded={previewTall}
                  >
                    {previewTall ? (
                      <>
                        <ChevronUp size={15} />
                        <span>{lang === 'ko' ? '프리뷰 기본 높이로 접기' : 'Collapse Preview Height'}</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown size={15} />
                        <span>{lang === 'ko' ? '프리뷰 세로로 크게 보기' : 'Expand Preview Taller'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section: Unified Framework Selector & Split Code Showcase */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-init-head">
              <div>
                <span className="ld-sub-eyebrow">MULTI-FRAMEWORK</span>
                <h2 className="ld-section-title">
                  {lang === 'ko'
                    ? '환경별 초기화 코드 & 단일 스키마'
                    : 'Environment Setup & Unified Schemas'}
                </h2>
                <p className="ld-section-desc">
                  {lang === 'ko'
                    ? '프레임워크 카드를 선택하면 동일한 layoutSchema.ts에 연결되는 환경별 초기화 코드를 바로 확인할 수 있습니다.'
                    : 'Select a framework below to inspect how the exact same layoutSchema.ts mounts in each ecosystem.'}
                </p>
              </div>
            </div>

            <div className="ld-exports-strip" style={{ marginBottom: 20 }}>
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
                    <ReactBrandIcon size={34} />
                  </span>
                  <div className="ld-export-meta">
                    <code className="ld-export-pkg">reddokia/react</code>
                    <h3 className="ld-export-title">React 18 / 19</h3>
                  </div>
                </div>
                <p className="ld-export-desc">
                  {lang === 'ko'
                    ? '표준 JSX 함수 컴포넌트를 그대로 패널에 연결하며, 분할·분리 시에도 State와 Hooks가 유지됩니다.'
                    : 'Pass standard JSX components as panels—internal state and hooks stay alive across splits and pop-outs.'}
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
                    <VueBrandIcon size={34} />
                  </span>
                  <div className="ld-export-meta">
                    <code className="ld-export-pkg">reddokia/vue</code>
                    <h3 className="ld-export-title">Vue 3</h3>
                  </div>
                </div>
                <p className="ld-export-desc">
                  {lang === 'ko'
                    ? '<script setup>과 defineProps만으로 .vue SFC 패널을 작성하며 반응형 상태가 유지됩니다.'
                    : 'Author .vue SFC panels with <script setup> and defineProps—reactive state persists seamlessly.'}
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
                    <SvelteBrandIcon size={34} />
                  </span>
                  <div className="ld-export-meta">
                    <code className="ld-export-pkg">reddokia/svelte</code>
                    <h3 className="ld-export-title">Svelte 5</h3>
                  </div>
                </div>
                <p className="ld-export-desc">
                  {lang === 'ko'
                    ? '$props() Runes 기반 .svelte 패널과 <RedDokia />를 네이티브 문법 그대로 사용합니다.'
                    : 'Use $props() Runes .svelte panels and <RedDokia /> with native Svelte 5 syntax.'}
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
                    <VanillaBrandIcon size={34} />
                  </span>
                  <div className="ld-export-meta">
                    <code className="ld-export-pkg">reddokia</code>
                    <h3 className="ld-export-title">Vanilla TS / JS</h3>
                  </div>
                </div>
                <p className="ld-export-desc">
                  {lang === 'ko'
                    ? '의존성 없는 순수 DOM 코어 엔진으로 new RedDokia() 한 줄로 즉시 마운트합니다.'
                    : 'Zero-dependency pure DOM core engine—mount a full workspace with a single new RedDokia() call.'}
                </p>
              </div>
            </div>

            <div className="ld-split-code">
              <div className="ld-code-card ld-code-card-shared">
                <div className="ld-code-header">
                  <div className="ld-code-tabs">
                    <span className="ld-code-tab ld-code-tab-active">
                      <span>layoutSchema.ts</span>
                      <span className="ld-code-tab-badge">
                        {lang === 'ko' ? '4종 공통 · 수정 0줄' : 'SHARED · 0 LINES CHANGED'}
                      </span>
                    </span>
                  </div>
                </div>
                <pre className="ld-code-pre">
                  <code>
                    {highlightedSharedLines
                      ? highlightedSharedLines.map((lineTokens, lineIdx) => (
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
                            {lineIdx < highlightedSharedLines.length - 1
                              ? '\n'
                              : null}
                          </React.Fragment>
                        ))
                      : sharedSchemaCode}
                  </code>
                </pre>
              </div>

              <div className="ld-code-card">
                <div className="ld-code-header">
                  <div
                    className="ld-code-tabs"
                    role="tablist"
                    aria-label="Quick start files"
                  >
                    {QUICKSTART_TAB_IDS.filter(t => t !== 'layoutSchema.ts').map(tabId => {
                      const label = getTabLabel(tabId, activeFw);
                      const isShared = tabId === 'viewsSchema.ts';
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
          </div>
        </section>

        {/* Section: Alternating 2-Row Core Architecture Spotlight + Open Spec Strip */}
        <section className="ld-section ld-section-spotlight">
          <div className="ld-container">
            <div className="ld-arch-header">
              <span className="ld-sub-eyebrow">CORE ARCHITECTURE</span>
              <h2 className="ld-section-title">
                {lang === 'ko'
                  ? '일반 스플릿 뷰를 넘어선 올인원 워크벤치 엔진'
                  : 'Engineered Beyond Simple Split Views'}
              </h2>
            </div>

            <div className="ld-spotlight-stack">
              {/* Spotlight Row 1: State-Preserving DOM Reparenting (Text Left, Visual Right) */}
              <div className="ld-spotlight-row">
                <div className="ld-spotlight-copy">
                  <span className="ld-spotlight-kicker">
                    <Layers size={14} />
                    <span>01 · ZERO-UNMOUNT REPARENTING</span>
                  </span>
                  <h3 className="ld-spotlight-title">
                    {lang === 'ko'
                      ? '분할·플로팅·팝아웃 시에도\n패널 상태 100% 보존'
                      : 'Zero Unmounts Across\nSplits, Floats & Pop-Outs'}
                  </h3>
                  <p className="ld-spotlight-desc">
                    {lang === 'ko'
                      ? '탭을 다른 그룹으로 옮기거나 플로팅 창·외부 모니터로 분리해도 실제 DOM을 파괴하지 않고 리페어런팅(Element.moveBefore 지원)해 WebGPU·Three.js 컨텍스트와 입력 상태를 그대로 유지합니다.'
                      : 'Persistent host DOM nodes are reparented with Element.moveBefore instead of unmounted, keeping WebGPU/Three.js contexts, scroll positions, and form inputs intact.'}
                  </p>
                  <div
                    className="ld-spotlight-pills"
                    role="tablist"
                    aria-label="Reparenting preview mode"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={reparentMode === 'docked'}
                      onClick={() => setReparentMode('docked')}
                      className={`ld-spotlight-pill ${
                        reparentMode === 'docked'
                          ? 'ld-spotlight-pill-active'
                          : ''
                      }`}
                    >
                      Docked Grid
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={reparentMode === 'floating'}
                      onClick={() => setReparentMode('floating')}
                      className={`ld-spotlight-pill ${
                        reparentMode === 'floating'
                          ? 'ld-spotlight-pill-active'
                          : ''
                      }`}
                    >
                      Floating Window
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={reparentMode === 'popout'}
                      onClick={() => setReparentMode('popout')}
                      className={`ld-spotlight-pill ${
                        reparentMode === 'popout'
                          ? 'ld-spotlight-pill-active'
                          : ''
                      }`}
                    >
                      OS Pop-out
                    </button>
                  </div>
                </div>

                <div
                  className={`ld-spotlight-stage ld-stage-reparent ld-mode-${reparentMode}`}
                  aria-label="Interactive state preservation diagram"
                >
                  <div className="ld-stage-chrome">
                    <span className="ld-stage-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ld-stage-chrome-label">
                      RedDokia Host Window
                    </span>
                    <span className="ld-stage-ok-badge">
                      <Check size={12} />
                      <span>0 Unmounts</span>
                    </span>
                  </div>

                  <div className="ld-reparent-canvas">
                    <div className="ld-reparent-main">
                      <div className="ld-reparent-pane ld-reparent-pane-muted">
                        <span>Explorer</span>
                      </div>
                      <div className="ld-reparent-pane ld-reparent-pane-slot">
                        {reparentMode !== 'docked' ? (
                          <span className="ld-reparent-placeholder">
                            {lang === 'ko'
                              ? '원위치 슬롯 유지'
                              : 'Origin slot preserved'}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="ld-reparent-live-node">
                      {reparentMode === 'popout' ? (
                        <div className="ld-reparent-os-chrome" aria-hidden="true">
                          <span className="ld-os-dot ld-os-dot-red" />
                          <span className="ld-os-dot ld-os-dot-yellow" />
                          <span className="ld-os-dot ld-os-dot-green" />
                          <span className="ld-os-title">Pop-out Window</span>
                        </div>
                      ) : null}
                      <div className="ld-reparent-node-head">
                        <span className="ld-reparent-node-dot" />
                        <strong>3D Viewport</strong>
                        <span className="ld-reparent-node-tag">
                          {reparentMode === 'docked'
                            ? 'Docked'
                            : reparentMode === 'floating'
                              ? 'Floating'
                              : 'OS Pop-out'}
                        </span>
                      </div>
                      <div className="ld-reparent-node-body">
                        <div className="ld-reparent-orb" aria-hidden="true" />
                        <div className="ld-reparent-metrics">
                          <span>WebGL Context: Alive</span>
                          <span>DOM Mounts: 1</span>
                        </div>
                      </div>
                    </div>

                    {reparentMode === 'popout' ? (
                      <div className="ld-reparent-bridge" aria-hidden="true">
                        <span>CSS · Theme · Favicon Synced</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Spotlight Row 2: 6-Slot EdgeBar Shell (Visual Left, Text Right) */}
              <div className="ld-spotlight-row ld-spotlight-row-reverse">
                <div className="ld-spotlight-copy">
                  <span className="ld-spotlight-kicker">
                    <PanelRight size={14} />
                    <span>02 · 6-SLOT EDGEBAR SHELL</span>
                  </span>
                  <h3 className="ld-spotlight-title">
                    {lang === 'ko'
                      ? 'JetBrains 스타일\n6슬롯 외곽 사이드바'
                      : 'JetBrains-Style\n6-Slot EdgeBar Shell'}
                  </h3>
                  <p className="ld-spotlight-desc">
                    {lang === 'ko'
                      ? '좌·우·하단 6개 외곽 도구 슬롯이 중앙의 보호된 Contents 스테이지를 감싸는 구조입니다. 아래 슬롯을 눌러 각 영역이 독립적으로 여닫히는 동작을 바로 확인해 보세요.'
                      : 'Six declarative perimeter slots wrap a protected center Contents stage. Toggle any slot below to see how each sidebar expands without disturbing your workspace.'}
                  </p>
                  <div className="ld-slot-toggles">
                    {EDGE_SLOT_KEYS.map(slotKey => {
                      const isOpen = edgeSlots[slotKey];
                      return (
                        <button
                          key={slotKey}
                          type="button"
                          onClick={() => toggleEdgeSlot(slotKey)}
                          className={`ld-slot-toggle ${
                            isOpen ? 'ld-slot-toggle-on' : ''
                          }`}
                        >
                          <span className="ld-slot-toggle-dot" />
                          <span>{slotKey}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="ld-spotlight-stage ld-stage-edgebar"
                  aria-label="Interactive 6-slot EdgeBar layout diagram"
                >
                  <div className="ld-stage-chrome">
                    <span className="ld-stage-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ld-stage-chrome-label">
                      layoutSchema.ts — 6 Perimeter Slots
                    </span>
                  </div>

                  <div className="ld-edge-ide">
                    <div className="ld-edge-rail ld-edge-rail-left">
                      <div className="ld-edge-rail-group">
                        <button
                          type="button"
                          onClick={() => toggleEdgeSlot('leftTop')}
                          className={`ld-edge-rail-btn ${
                            edgeSlots.leftTop ? 'is-on' : ''
                          }`}
                          title="Toggle leftTop"
                        >
                          LT
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleEdgeSlot('leftBottom')}
                          className={`ld-edge-rail-btn ${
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
                        className={`ld-edge-rail-btn ${
                          edgeSlots.bottomLeft ? 'is-on' : ''
                        }`}
                        title="Toggle bottomLeft"
                      >
                        BL
                      </button>
                    </div>

                    <div className="ld-edge-body">
                      <div className="ld-edge-middle">
                        {(edgeSlots.leftTop || edgeSlots.leftBottom) && (
                          <div className="ld-edge-drawer ld-edge-drawer-side">
                            {edgeSlots.leftTop && (
                              <div className="ld-edge-slot-box">leftTop</div>
                            )}
                            {edgeSlots.leftBottom && (
                              <div className="ld-edge-slot-box">leftBottom</div>
                            )}
                          </div>
                        )}

                        <div className="ld-edge-center">
                          <span className="ld-edge-center-badge">
                            Protected Center
                          </span>
                          <strong>Contents Stage</strong>
                        </div>

                        {(edgeSlots.rightTop || edgeSlots.rightBottom) && (
                          <div className="ld-edge-drawer ld-edge-drawer-side">
                            {edgeSlots.rightTop && (
                              <div className="ld-edge-slot-box">rightTop</div>
                            )}
                            {edgeSlots.rightBottom && (
                              <div className="ld-edge-slot-box">rightBottom</div>
                            )}
                          </div>
                        )}
                      </div>

                      {(edgeSlots.bottomLeft || edgeSlots.bottomRight) && (
                        <div className="ld-edge-drawer ld-edge-drawer-bottom">
                          {edgeSlots.bottomLeft && (
                            <div className="ld-edge-slot-box">bottomLeft</div>
                          )}
                          {edgeSlots.bottomRight && (
                            <div className="ld-edge-slot-box">bottomRight</div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="ld-edge-rail ld-edge-rail-right">
                      <div className="ld-edge-rail-group">
                        <button
                          type="button"
                          onClick={() => toggleEdgeSlot('rightTop')}
                          className={`ld-edge-rail-btn ${
                            edgeSlots.rightTop ? 'is-on' : ''
                          }`}
                          title="Toggle rightTop"
                        >
                          RT
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleEdgeSlot('rightBottom')}
                          className={`ld-edge-rail-btn ${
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
                        className={`ld-edge-rail-btn ${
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

            {/* Bottom Open 3-Column Spec Strip (Box-Free Hairline) */}
            <div className="ld-spec-strip">
              <div className="ld-spec-item">
                <div className="ld-spec-head">
                  <ExternalLink size={16} className="ld-spec-icon" />
                  <h4 className="ld-spec-title">
                    {lang === 'ko'
                      ? '별도 설정 없는 OS 팝아웃'
                      : 'Zero-Config OS Pop-Outs'}
                  </h4>
                </div>
                <p className="ld-spec-desc">
                  {lang === 'ko'
                    ? 'HTML 템플릿 없이 스타일·테마·파비콘을 자동 동기화하며, 창을 닫으면 원위치로 복귀합니다.'
                    : 'Styles, themes, and favicons mirror automatically with safe redock when closed.'}
                </p>
              </div>

              <div className="ld-spec-item">
                <div className="ld-spec-head">
                  <History size={16} className="ld-spec-icon" />
                  <h4 className="ld-spec-title">
                    {lang === 'ko'
                      ? '자동 저장 · JSON 스냅샷 · 리사이즈'
                      : 'Persistence & 1-Frame Resize'}
                  </h4>
                </div>
                <p className="ld-spec-desc">
                  {lang === 'ko'
                    ? 'storageKey 자동 저장, toJSON/fromJSON 직렬화, 1프레임 배치 onViewResize를 기본 제공합니다.'
                    : 'Built-in storageKey persistence, JSON snapshots, and 1-frame batched onViewResize.'}
                </p>
              </div>

              <div className="ld-spec-item">
                <div className="ld-spec-head">
                  <SunMoon size={16} className="ld-spec-icon" />
                  <h4 className="ld-spec-title">
                    {lang === 'ko'
                      ? '테마 토큰 · 오픈 다국어 · Strict CSP'
                      : 'Theme Tokens, Open i18n & CSP'}
                  </h4>
                </div>
                <p className="ld-spec-desc">
                  {lang === 'ko'
                    ? 'CSS 변수 테마 상속, 커스텀 로케일 확장, Strict CSP nonce까지 단일 패키지에 내장합니다.'
                    : 'CSS token inheritance, arbitrary custom locales, and Strict CSP nonce built in.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Editorial Index for 20-Step Curriculum (5 Tracks + 2 Showcases) */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-editorial-layout">
              <div className="ld-editorial-aside">
                <span className="ld-sub-eyebrow">LIVE TUTORIALS</span>
                <h2 className="ld-section-title">
                  {lang === 'ko'
                    ? '20단계 실전 가이드 & 쇼케이스'
                    : '20-Step Interactive Curriculum'}
                </h2>
                <p className="ld-section-desc">
                  {lang === 'ko'
                    ? '기초부터 외부 리사이즈·OS 파일 드롭·풀스펙 쇼케이스까지 5개 트랙(20단계) + 쇼케이스 2종을 브라우저에서 직접 조작하고 React · Vue · Svelte 5 · Vanilla 소스를 비교하세요.'
                    : 'Run 20 progressive feature steps across 5 focused tracks plus 2 full showcases with live React, Vue 3, Svelte 5, and Vanilla TS source code.'}
                </p>
                <a href={examplesUrl} className="ld-editorial-cta">
                  <span>
                    {lang === 'ko'
                      ? '전체 튜토리얼 열기'
                      : 'Open All Tutorials'}
                  </span>
                  <ArrowRight size={15} />
                </a>
              </div>

              <div className="ld-editorial-list">
                <div className="ld-index-group-label">
                  20-STEP CURRICULUM (5 TRACKS) + 2 SHOWCASES
                </div>

                <a href={`${examplesUrl}#quickstart`} className="ld-index-row">
                  <span className="ld-index-num">TRACK 1</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko' ? '코어 레이아웃 & 크기 제약 (STEP 01–06)' : 'Core Layout & Size Constraints (STEP 01–06)'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '빠른 시작, 멀티 탭 그룹, 행·열 중첩 분할, 크기 제약, 빈 영역 커스텀, 잠금 & 헤더리스'
                        : 'Quickstart, multi-tab groups, nested row/col splits, size bounds, empty contents & locked/headerless'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>

                <a href={`${examplesUrl}#edgebar-sidebars`} className="ld-index-row">
                  <span className="ld-index-num">TRACK 2</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko' ? '워크벤치 쉘 & 플로팅·팝아웃 (STEP 07–09)' : 'Workbench Shell & Floating/Pop-out (STEP 07–09)'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '6슬롯 EdgeBar, TopBar 다단계 메뉴 & StatusBar, 플로팅 창 · OS 팝아웃 & 상태 보존'
                        : '6-slot EdgeBar, TopBar menus & StatusBar, floating windows, OS pop-outs & Keep-Alive'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>

                <a href={`${examplesUrl}#group-header-actions`} className="ld-index-row">
                  <span className="ld-index-num">TRACK 3</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko' ? '탭 & 그룹 인터랙션 (STEP 10–13)' : 'Tab & Group Interactions (STEP 10–13)'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '그룹 헤더 커스텀 액션, 탭 컨텍스트 메뉴, 핀·미저장·배지 & 일괄 닫기, 비동기 닫기 가드'
                        : 'Group header actions, tab context menus, pinned/dirty/badge & bulk close, async close guard'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>

                <a href={`${examplesUrl}#themes-and-tokens`} className="ld-index-row">
                  <span className="ld-index-num">TRACK 4</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko' ? '테마 · 다국어 & 영속성 (STEP 14–16)' : 'Theming, i18n & Persistence (STEP 14–16)'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '커스텀 테마 & 디자인 토큰, 오픈 다국어(en/ko/ja + 커스텀), 자동 저장(storageKey) & JSON 스냅샷'
                        : 'Custom themes & design tokens, open i18n (built-in + custom locales), storageKey & JSON snapshots'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>

                <a href={`${examplesUrl}#view-resize-and-geometry`} className="ld-index-row">
                  <span className="ld-index-num">TRACK 5</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko' ? '외부 리사이즈 · 제어 & DnD (STEP 17–20)' : 'External Resize, Control & DnD (STEP 17–20)'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '1프레임 배치 onViewResize, 외부 컨트롤러 명령, OS 로컬 파일 드롭, 외부 드래그 & 2개 실전 쇼케이스'
                        : '1-frame batched onViewResize, external controller commands, OS native file drop, external drag & 2 showcases'}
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
          <div className="ld-footer-brand">
            <a href={baseUrl} className="ld-brand" aria-label="RedDokia">
              <RedDokiaMark size={20} />
              <RedDokiaLogo height={20} />
            </a>
            <span className="ld-footer-sep" aria-hidden="true">·</span>
            <span>
              © 2026-present{' '}
              <a
                href="https://github.com/redcamel"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}
              >
                RedCamel
              </a>
            </span>
          </div>
          <div className="ld-footer-links">
            <a href={examplesUrl}>Examples</a>
            <a href={docsUrl}>Documentation</a>
            <a href={apiDocsUrl}>API Reference</a>
            <a
              href="https://github.com/redcamel/RedDokia"
              target="_blank"
              rel="noopener noreferrer"
              className="ld-footer-github"
              aria-label="GitHub Repository"
              title="GitHub"
            >
              <GitHubBrandIcon size={16} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingApp;
