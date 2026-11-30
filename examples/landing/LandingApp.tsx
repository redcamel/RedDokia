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
  Plus,
  RotateCcw,
  SunMoon,
  Terminal,
  Trash2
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
import { LandingFooter } from './LandingFooter';
import {
  RedGpuViewport,
  type OrbGeometryType,
  type RedGpuViewportState,
  type RingGeometryType
} from './RedGpuViewport';
import {
  GitHubBrandIcon,
  QUICKSTART_FILES,
  QUICKSTART_TAB_IDS,
  ReactBrandIcon,
  SvelteBrandIcon,
  VanillaBrandIcon,
  VueBrandIcon,
  getInitialLang,
  getTabLabel,
  highlightLandingCode,
  saveLandingLang,
  type LandingLang,
  type QuickStartTabId,
  type TargetFramework
} from './landingShared';
import './landing.css';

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

const LandingLangContext = createContext<LandingLang>('en');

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

interface DemoStudioState extends RedGpuViewportState {
  note: string;
}

interface DemoPreset {
  id: string;
  name: string;
  custom?: boolean;
  config: RedGpuViewportState;
}

const DEFAULT_STUDIO_PRESETS: DemoPreset[] = [
  {
    id: 'orbital-core',
    name: 'Orbital Core',
    config: {
      orbGeometry: 'sphere',
      orbColor: '#3574f0',
      orbScale: 1,
      ringGeometry: 'torus',
      ringColor: '#fdb48d',
      ringScale: 1,
      speed: 1,
      showGrid: true,
      showAxis: false,
      lightColor: '#ffffff',
      lightIntensity: 1.6,
    },
  },
  {
    id: 'quantum-knot',
    name: 'Quantum Knot',
    config: {
      orbGeometry: 'torusKnot',
      orbColor: '#a855f7',
      orbScale: 1.05,
      ringGeometry: 'torusKnot',
      ringColor: '#38bdf8',
      ringScale: 1,
      speed: 1.4,
      showGrid: true,
      showAxis: false,
      lightColor: '#c4b5fd',
      lightIntensity: 1.9,
    },
  },
  {
    id: 'cyber-cube',
    name: 'Cyber Cube',
    config: {
      orbGeometry: 'box',
      orbColor: '#10b981',
      orbScale: 0.95,
      ringGeometry: 'cylinder',
      ringColor: '#3574f0',
      ringScale: 1.05,
      speed: 0.8,
      showGrid: true,
      showAxis: true,
      lightColor: '#93c5fd',
      lightIntensity: 1.7,
    },
  },
  {
    id: 'solar-beacon',
    name: 'Solar Beacon',
    config: {
      orbGeometry: 'cone',
      orbColor: '#ff5a4e',
      orbScale: 1.05,
      ringGeometry: 'torus',
      ringColor: '#fdb48d',
      ringScale: 1.1,
      speed: 1.8,
      showGrid: false,
      showAxis: false,
      lightColor: '#fdb48d',
      lightIntensity: 2.2,
    },
  },
];

const DEFAULT_STUDIO_STATE: DemoStudioState = {
  ...DEFAULT_STUDIO_PRESETS[0].config,
  note: `// Try editing this text, then drag this tab to split or float!\nexport const layout = {\n  contents: ['viewport-main', 'shader-preview'],\n};`,
};

const ORB_GEOMETRY_OPTIONS: Array<{ id: OrbGeometryType; label: string }> = [
  { id: 'sphere', label: 'Sphere' },
  { id: 'box', label: 'Box' },
  { id: 'torusKnot', label: 'TorusKnot' },
  { id: 'cone', label: 'Cone' },
];

const RING_GEOMETRY_OPTIONS: Array<{ id: RingGeometryType; label: string }> = [
  { id: 'torus', label: 'Torus' },
  { id: 'torusKnot', label: 'TorusKnot' },
  { id: 'cylinder', label: 'Disc' },
];

const CORE_SWATCHES = ['#3574f0', '#10b981', '#ff5a4e', '#a855f7'];
const RING_SWATCHES = ['#fdb48d', '#38bdf8', '#3574f0', '#10b981', '#a855f7'];
const LIGHT_SWATCHES = ['#ffffff', '#fdb48d', '#93c5fd', '#c4b5fd'];

function isPresetModified(
  state: RedGpuViewportState,
  preset: RedGpuViewportState
): boolean {
  return (
    state.orbGeometry !== preset.orbGeometry ||
    state.orbColor !== preset.orbColor ||
    state.orbScale !== preset.orbScale ||
    state.ringGeometry !== preset.ringGeometry ||
    state.ringColor !== preset.ringColor ||
    state.ringScale !== preset.ringScale ||
    state.speed !== preset.speed ||
    state.showGrid !== preset.showGrid ||
    state.showAxis !== preset.showAxis ||
    state.lightColor !== preset.lightColor ||
    state.lightIntensity !== preset.lightIntensity
  );
}

const DemoStudioContext = createContext<{
  state: DemoStudioState;
  presets: DemoPreset[];
  activePresetId: string;
  activePreset: DemoPreset;
  isModified: boolean;
  selectPreset: (id: string) => void;
  saveCustomPreset: () => void;
  deleteCustomPreset: (id: string) => void;
  patch: (next: Partial<DemoStudioState>) => void;
  resetPreset: () => void;
  toggleTheme: () => void;
}>({
  state: DEFAULT_STUDIO_STATE,
  presets: DEFAULT_STUDIO_PRESETS,
  activePresetId: DEFAULT_STUDIO_PRESETS[0].id,
  activePreset: DEFAULT_STUDIO_PRESETS[0],
  isModified: false,
  selectPreset: () => {},
  saveCustomPreset: () => {},
  deleteCustomPreset: () => {},
  patch: () => {},
  resetPreset: () => {},
  toggleTheme: () => {},
});

const PresetsManagerPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const lang = useContext(LandingLangContext);
  const {
    presets,
    activePresetId,
    isModified,
    selectPreset,
    saveCustomPreset,
    deleteCustomPreset,
  } = useContext(DemoStudioContext);

  return (
    <div style={DEMO_TOOL_ROOT_STYLE}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={DEMO_PILL_STYLE}>PRESETS</span>
        <span style={{ fontSize: 11, color: 'var(--rd-text-muted)', fontFamily: 'var(--rd-font-mono)' }}>
          {presets.length} {presets.length === 1 ? 'preset' : 'presets'}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {presets.map(preset => {
          const active = preset.id === activePresetId;
          const ringLabel = preset.config.ringGeometry === 'cylinder' ? 'disc' : preset.config.ringGeometry;
          return (
            <div
              key={preset.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <button
                type="button"
                onClick={() => selectPreset(preset.id)}
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  padding: '8px 10px',
                  borderRadius: 7,
                  border: active
                    ? `1px solid ${preset.config.orbColor}`
                    : '1px solid var(--rd-border)',
                  backgroundColor: active
                    ? 'color-mix(in srgb, var(--rd-accent) 14%, transparent)'
                    : 'var(--rd-group-header-bg)',
                  color: 'var(--rd-text-main)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 6,
                    width: '100%',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12.5,
                      fontWeight: active ? 700 : 500,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: preset.config.orbColor,
                        }}
                      />
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: preset.config.ringColor,
                          marginLeft: -3,
                          border: '1px solid var(--rd-panel-bg)',
                        }}
                      />
                    </span>
                    {preset.name}
                  </span>
                  {active && isModified && (
                    <span
                      style={{
                        fontFamily: 'var(--rd-font-mono)',
                        fontSize: 9.5,
                        fontWeight: 700,
                        padding: '1px 5px',
                        borderRadius: 4,
                        color: 'var(--rd-accent-secondary)',
                        backgroundColor: 'color-mix(in srgb, var(--rd-accent) 18%, transparent)',
                        flexShrink: 0,
                      }}
                    >
                      MOD
                    </span>
                  )}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--rd-font-mono)',
                    fontSize: 10.5,
                    color: 'var(--rd-text-muted)',
                    opacity: 0.85,
                  }}
                >
                  {preset.config.orbGeometry} / {ringLabel} · {preset.config.speed.toFixed(1)}x
                </span>
              </button>
              {preset.custom && (
                <button
                  type="button"
                  aria-label={`Delete ${preset.name}`}
                  title={lang === 'ko' ? '프리셋 삭제' : 'Delete preset'}
                  onClick={() => deleteCustomPreset(preset.id)}
                  style={{
                    width: 26,
                    height: 26,
                    flexShrink: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 6,
                    border: '1px solid var(--rd-border)',
                    backgroundColor: 'var(--rd-group-header-bg)',
                    color: 'var(--rd-text-muted)',
                    cursor: 'pointer',
                  }}
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 'auto' }}>
        <button
          type="button"
          style={{
            ...DEMO_ACTION_BTN_STYLE,
            width: '100%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
          onClick={saveCustomPreset}
        >
          <Plus size={13} />
          <span>{lang === 'ko' ? '현재 설정 저장' : 'Save Current'}</span>
        </button>
        <button
          type="button"
          style={{ ...DEMO_ACTION_BTN_STYLE, width: '100%', opacity: 0.85 }}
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
  height,
  layoutState
}) => {
  const lang = useContext(LandingLangContext);
  const { state, activePreset, isModified } = useContext(DemoStudioContext);
  const [ticks, setTicks] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTicks(v => v + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const isDark = layoutState.themeId !== 'light';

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
          RedGPU · {Math.round(width)} × {Math.round(height)} px · {ticks}s
        </span>
        <span
          style={{
            fontFamily: 'var(--rd-font-mono)',
            fontSize: 11.5,
            color: 'var(--rd-text-muted)',
          }}
        >
          {lang === 'ko' ? '프리셋:' : 'Preset:'}{' '}
          <strong style={{ color: state.orbColor }}>
            {activePreset.name}
            {isModified ? ' *' : ''}
          </strong>
        </span>
      </div>

      <RedGpuViewport
        state={state}
        isDark={isDark}
        lang={lang}
        width={width}
        height={height}
      />

      <div style={{ fontSize: 12, color: 'var(--rd-text-muted)', textAlign: 'center' }}>
        {lang === 'ko'
          ? '마우스로 3D 카메라를 회전하고, 인스펙터 조작·플로팅·팝아웃 시에도 WebGPU 컨텍스트가 유지됩니다.'
          : 'Drag to orbit the live RedGPU 3D scene—WebGPU context and state stay alive across split, float, and pop-out.'}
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

const INSPECTOR_SECTION_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  paddingTop: 10,
  borderTop: '1px solid var(--rd-border)',
};

const INSPECTOR_SECTION_TITLE_STYLE: React.CSSProperties = {
  fontSize: 10.5,
  fontWeight: 700,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-muted)',
};

const InspectorPreviewPanel: React.FC<RedDokiaViewRenderProps> = () => {
  const lang = useContext(LandingLangContext);
  const { state, activePreset, isModified, patch, resetPreset } =
    useContext(DemoStudioContext);

  const renderGeoChip = (
    label: string,
    selected: boolean,
    accent: string,
    onClick: () => void
  ) => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      style={{
        padding: '3px 8px',
        borderRadius: 6,
        fontSize: 11,
        fontWeight: selected ? 700 : 500,
        fontFamily: 'var(--rd-font-mono)',
        border: selected
          ? `1px solid ${accent}`
          : '1px solid var(--rd-border)',
        backgroundColor: selected
          ? 'color-mix(in srgb, var(--rd-accent) 18%, transparent)'
          : 'var(--rd-group-header-bg)',
        color: 'var(--rd-text-main)',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  );

  const renderSwatches = (
    swatches: string[],
    current: string,
    onPick: (color: string) => void
  ) => (
    <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
      {swatches.map(color => (
        <button
          key={color}
          type="button"
          aria-label={`Color ${color}`}
          onClick={() => onPick(color)}
          style={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            backgroundColor: color,
            border:
              current === color
                ? '2px solid #FFFFFF'
                : '1px solid var(--rd-border)',
            boxShadow: current === color ? `0 0 0 2px ${color}` : 'none',
            cursor: 'pointer',
          }}
        />
      ))}
    </div>
  );

  return (
    <div style={{ ...DEMO_TOOL_ROOT_STYLE, gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
        <span style={DEMO_PILL_STYLE}>INSPECTOR</span>
        <span
          style={{
            fontSize: 11.5,
            fontFamily: 'var(--rd-font-mono)',
            color: state.orbColor,
            fontWeight: 700,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {activePreset.name}
          {isModified ? ' *' : ''}
        </span>
      </div>

      {/* Core Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={INSPECTOR_SECTION_TITLE_STYLE}>
          {lang === 'ko' ? '코어 메시' : 'Core Mesh'}
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {ORB_GEOMETRY_OPTIONS.map(opt =>
            renderGeoChip(opt.label, state.orbGeometry === opt.id, state.orbColor, () =>
              patch({ orbGeometry: opt.id })
            )
          )}
        </div>
        {renderSwatches(CORE_SWATCHES, state.orbColor, color =>
          patch({ orbColor: color })
        )}
        <label style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 11.5, color: 'var(--rd-text-muted)' }}>
          <span style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>{lang === 'ko' ? '스케일' : 'Scale'}</span>
            <strong style={{ color: 'var(--rd-text-main)', fontFamily: 'var(--rd-font-mono)' }}>
              {Math.round(state.orbScale * 100)}%
            </strong>
          </span>
          <input
            type="range"
            min={0.6}
            max={1.4}
            step={0.05}
            value={state.orbScale}
            onChange={e => patch({ orbScale: Number(e.target.value) })}
          />
        </label>
      </div>

      {/* Ring Section */}
      <div style={INSPECTOR_SECTION_STYLE}>
        <span style={INSPECTOR_SECTION_TITLE_STYLE}>
          {lang === 'ko' ? '오빗 링' : 'Orbit Ring'}
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {RING_GEOMETRY_OPTIONS.map(opt =>
            renderGeoChip(opt.label, state.ringGeometry === opt.id, state.ringColor, () =>
              patch({ ringGeometry: opt.id })
            )
          )}
        </div>
        {renderSwatches(RING_SWATCHES, state.ringColor, color =>
          patch({ ringColor: color })
        )}
        <label style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 11.5, color: 'var(--rd-text-muted)' }}>
          <span style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>{lang === 'ko' ? '링 스케일' : 'Ring Scale'}</span>
            <strong style={{ color: 'var(--rd-text-main)', fontFamily: 'var(--rd-font-mono)' }}>
              {Math.round(state.ringScale * 100)}%
            </strong>
          </span>
          <input
            type="range"
            min={0.65}
            max={1.35}
            step={0.05}
            value={state.ringScale}
            onChange={e => patch({ ringScale: Number(e.target.value) })}
          />
        </label>
      </div>

      {/* Motion & Stage Section */}
      <div style={INSPECTOR_SECTION_STYLE}>
        <span style={INSPECTOR_SECTION_TITLE_STYLE}>
          {lang === 'ko' ? '스테이지 & 라이트' : 'Stage & Light'}
        </span>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 11.5, color: 'var(--rd-text-muted)' }}>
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
        <label style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 11.5, color: 'var(--rd-text-muted)' }}>
          <span style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>{lang === 'ko' ? '조명 강도' : 'Light Intensity'}</span>
            <strong style={{ color: 'var(--rd-text-main)', fontFamily: 'var(--rd-font-mono)' }}>
              {state.lightIntensity.toFixed(1)}
            </strong>
          </span>
          <input
            type="range"
            min={0.4}
            max={3.2}
            step={0.1}
            value={state.lightIntensity}
            onChange={e => patch({ lightIntensity: Number(e.target.value) })}
          />
        </label>
        {renderSwatches(LIGHT_SWATCHES, state.lightColor, color =>
          patch({ lightColor: color })
        )}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 2 }}>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: 'var(--rd-text-main)',
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={state.showGrid}
              onChange={e => patch({ showGrid: e.target.checked })}
            />
            <span>{lang === 'ko' ? '그리드' : 'Grid'}</span>
          </label>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: 'var(--rd-text-main)',
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={state.showAxis}
              onChange={e => patch({ showAxis: e.target.checked })}
            />
            <span>{lang === 'ko' ? '월드 축' : 'Axis'}</span>
          </label>
        </div>
      </div>

      <div style={{ ...DEMO_BTN_ROW_STYLE, marginTop: 'auto', paddingTop: 4 }}>
        <button
          type="button"
          style={{ ...DEMO_ACTION_BTN_STYLE, width: '100%' }}
          onClick={resetPreset}
        >
          {lang === 'ko' ? '프리셋 초기화' : 'Reset Preset'}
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
  const { state, activePreset, isModified } = useContext(DemoStudioContext);
  const ringLabel = state.ringGeometry === 'cylinder' ? 'disc' : state.ringGeometry;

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
        <span>
          {activePreset.name}
          {isModified ? ' *' : ''}
        </span>
      </span>
      <span style={{ opacity: 0.45 }}>|</span>
      <span style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 11 }}>
        {state.orbGeometry} / {ringLabel} · {state.speed.toFixed(1)}x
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
        label: 'Toggle Presets',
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
    children: ['scene-presets']
  },
  contents: {
    id: 'ld-center',
    size: 620,
    children: ['viewport-main', 'shader-preview']
  },
  rightTopEdgeBar: {
    id: 'ld-right',
    size: 255,
    minWidth: 195,
    children: ['inspector-prop']
  },
  statusBar: {
    left: DemoStatusBarLeft,
    right: DemoStatusBarRight,
  },
};

const LANDING_DEMO_VIEWS: RedDokiaViewSchema[] = [
  {
    id: 'scene-presets',
    title: 'Presets',
    icon: 'Layers',
    component: PresetsManagerPanel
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

export function LandingApp() {
  const [lang, setLang] = useState<LandingLang>(getInitialLang);
  const [demoTheme, setDemoTheme] = useState<'dark' | 'light'>('dark');
  const [activeFw, setActiveFw] = useState<TargetFramework>('react');
  const [activeCodeTab, setActiveCodeTab] =
    useState<QuickStartTabId>('index');
  const [studioPresets, setStudioPresets] = useState<DemoPreset[]>(DEFAULT_STUDIO_PRESETS);
  const [activePresetId, setActivePresetId] = useState<string>(DEFAULT_STUDIO_PRESETS[0].id);
  const [studioState, setStudioState] = useState<DemoStudioState>(DEFAULT_STUDIO_STATE);
  const customPresetCounterRef = useRef(1);
  const [previewTall, setPreviewTall] = useState(false);
  const [reparentMode, setReparentMode] = useState<ReparentStageMode>('docked');
  const [reparentAuto, setReparentAuto] = useState(true);
  const [edgeSlots, setEdgeSlots] =
    useState<Record<EdgeSlotKey, boolean>>(DEFAULT_EDGE_SLOTS);
  const [edgeAuto, setEdgeAuto] = useState(true);
  const [copied, setCopied] = useState(false);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const demoCtrlRef = useRef<RedDokiaController | null>(null);

  useEffect(() => {
    if (!reparentAuto) return;
    const modes: ReparentStageMode[] = ['docked', 'floating', 'popout'];
    const timer = window.setInterval(() => {
      setReparentMode(prev => modes[(modes.indexOf(prev) + 1) % modes.length]);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reparentAuto]);

  useEffect(() => {
    if (!edgeAuto) return;
    const presets: Array<Record<EdgeSlotKey, boolean>> = [
      DEFAULT_EDGE_SLOTS,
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
    let idx = 0;
    const timer = window.setInterval(() => {
      idx = (idx + 1) % presets.length;
      setEdgeSlots(presets[idx]);
    }, 2100);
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

  const installCommand = 'npm install reddokia';
  const activePreset =
    studioPresets.find(p => p.id === activePresetId) ?? studioPresets[0];
  const isModified = isPresetModified(studioState, activePreset.config);

  const patchStudio = (next: Partial<DemoStudioState>) =>
    setStudioState(prev => ({ ...prev, ...next }));

  const selectPreset = (id: string) => {
    const target = studioPresets.find(p => p.id === id);
    if (!target) return;
    setActivePresetId(target.id);
    setStudioState(prev => ({
      ...target.config,
      note: prev.note,
    }));
  };

  const saveCustomPreset = () => {
    const num = customPresetCounterRef.current++;
    const id = `custom-${num}`;
    const config: RedGpuViewportState = {
      orbGeometry: studioState.orbGeometry,
      orbColor: studioState.orbColor,
      orbScale: studioState.orbScale,
      ringGeometry: studioState.ringGeometry,
      ringColor: studioState.ringColor,
      ringScale: studioState.ringScale,
      speed: studioState.speed,
      showGrid: studioState.showGrid,
      showAxis: studioState.showAxis,
      lightColor: studioState.lightColor,
      lightIntensity: studioState.lightIntensity,
    };
    const nextPreset: DemoPreset = {
      id,
      name: `Custom #${num}`,
      custom: true,
      config,
    };
    setStudioPresets(prev => [...prev, nextPreset]);
    setActivePresetId(id);
  };

  const deleteCustomPreset = (id: string) => {
    setStudioPresets(prev => {
      const next = prev.filter(p => p.id !== id);
      if (next.length === 0) return prev;
      if (activePresetId === id) {
        const fallback = next[0];
        setActivePresetId(fallback.id);
        setStudioState(curr => ({
          ...fallback.config,
          note: curr.note,
        }));
      }
      return next;
    });
  };

  const resetPreset = () => {
    setStudioState(prev => ({
      ...activePreset.config,
      note: prev.note,
    }));
  };

  const sharedSchemaCode = QUICKSTART_FILES[activeFw]['layoutSchema.ts'];
  const activeSnippetCode = QUICKSTART_FILES[activeFw][activeCodeTab];

  const baseUrl = import.meta.env.BASE_URL;
  const examplesUrl = `${baseUrl}examples/`;
  const docsLocalePrefix = lang === 'ko' ? 'docs/ko/' : 'docs/en/';
  const docsUrl = `${baseUrl}${docsLocalePrefix}index.html`;
  const apiDocsUrl = `${baseUrl}${docsLocalePrefix}api/index.html`;

  const switchLang = (next: LandingLang) => {
    setLang(next);
    saveLandingLang(next);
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
              The Docking Engine
              <br />
              for Modern Web Apps.
            </h1>

            <p className="ld-hero-lead">
              {lang === 'ko'
                ? '복잡한 초기 설정 없이 직관적인 레이아웃 선언 몇 줄로 데스크톱급 도킹 워크스페이스를 구축하세요. 패널을 분할하고 외부 모니터로 분리해도 캔버스와 에디터 상태가 그대로 유지됩니다.'
                : 'Build desktop-class dockable workspaces with a few lines of declarative layout code. Split, float, or pop out any panel without losing canvas or editor state.'}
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
            <div className="ld-preview-stage">
              <div className="ld-preview-shell" data-theme={demoTheme}>
                <div className={`ld-preview-canvas ${previewTall ? 'ld-preview-canvas-tall' : ''}`}>
                  <LandingLangContext.Provider value={lang}>
                    <DemoStudioContext.Provider
                      value={{
                        state: studioState,
                        presets: studioPresets,
                        activePresetId,
                        activePreset,
                        isModified,
                        selectPreset,
                        saveCustomPreset,
                        deleteCustomPreset,
                        patch: patchStudio,
                        resetPreset,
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
          </div>
        </section>

        {/* Section: Unified Framework Selector & Split Code Showcase */}
        <section className="ld-section">
          <div className="ld-container">
            <div className="ld-init-head">
              <div>
                <span className="ld-sub-eyebrow">DECLARATIVE DX</span>
                <h2 className="ld-section-title">
                  {lang === 'ko'
                    ? '직관적인 레이아웃 선언, 평소 쓰던 컴포넌트 그대로'
                    : 'Declarative Layouts, Native Components as They Are'}
                </h2>
                <p className="ld-section-desc">
                  {lang === 'ko'
                    ? '복잡한 보일러플레이트 없이 레이아웃 구조와 컴포넌트를 선언하기만 하면 도킹·분할·리사이즈가 즉시 동작합니다.'
                    : 'Declare your layout structure and plug in your existing React, Vue, Svelte, or Vanilla components—docking, splitting, and resizing work out of the box.'}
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
                        {lang === 'ko' ? '선언형 레이아웃' : 'DECLARATIVE LAYOUT'}
                      </span>
                    </span>
                  </div>
                </div>
                <pre className="ld-code-pre">
                  <code>{highlightLandingCode(sharedSchemaCode)}</code>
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
                  <code>{highlightLandingCode(activeSnippetCode)}</code>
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
                      ? '탭을 분할하거나 플로팅 창·외부 모니터로 분리해도 컴포넌트가 언마운트되지 않습니다. WebGPU·Three.js 캔버스와 폼 입력 상태가 끊김 없이 그대로 유지됩니다.'
                      : 'Panels never unmount when split, floated, or popped out to another monitor—keeping WebGPU/Three.js canvases, scroll positions, and form inputs alive.'}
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
                      onClick={() => selectReparentMode('docked')}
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
                      onClick={() => selectReparentMode('floating')}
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
                      onClick={() => selectReparentMode('popout')}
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
                      ? '좌·우·하단 6개 사이드바 슬롯과 메인 작업 영역(Contents)을 스키마 하나로 구성합니다. 아래 버튼을 눌러 각 사이드바가 여닫히는 동작을 확인해 보세요.'
                      : 'Configure 6 left, right, and bottom sidebar slots around your main Contents area in one schema. Click any slot below to preview how it expands and collapses.'}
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
                    ? '별도 HTML 설정 없이 스타일·테마가 자동 동기화되며, 창을 닫으면 원래 자리로 돌아옵니다.'
                    : 'Styles, themes, and favicons sync automatically, and closing the window safely re-docks the panel.'}
                </p>
              </div>

              <div className="ld-spec-item">
                <div className="ld-spec-head">
                  <History size={16} className="ld-spec-icon" />
                  <h4 className="ld-spec-title">
                    {lang === 'ko'
                      ? '자동 저장 · JSON 스냅샷 · 실시간 리사이즈 감지'
                      : 'Persistence & Live Resize Detection'}
                  </h4>
                </div>
                <p className="ld-spec-desc">
                  {lang === 'ko'
                    ? '로컬 자동 저장(storageKey), JSON 레이아웃 저장·복원, 실시간 리사이즈 콜백(onViewResize)을 지원합니다.'
                    : 'Built-in localStorage auto-save (storageKey), JSON layout backup/restore, and live resize callbacks (onViewResize).'}
                </p>
              </div>

              <div className="ld-spec-item">
                <div className="ld-spec-head">
                  <SunMoon size={16} className="ld-spec-icon" />
                  <h4 className="ld-spec-title">
                    {lang === 'ko'
                      ? '테마 토큰 · 다국어 · Strict CSP'
                      : 'Theme Tokens, i18n & Strict CSP'}
                  </h4>
                </div>
                <p className="ld-spec-desc">
                  {lang === 'ko'
                    ? '다크·라이트 커스텀 테마, 다국어(ko/en/ja) 전환, Strict CSP 보안 설정을 기본 내장합니다.'
                    : 'Custom dark/light themes, built-in localization (en/ko/ja), and Strict CSP support out of the box.'}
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
                    ? '기초 레이아웃부터 외부 드래그·실전 쇼케이스까지, 22개 라이브 예제를 브라우저에서 직접 조작하고 프레임워크별 소스를 비교해 보세요.'
                    : 'Explore 22 interactive examples—from basic splits to external drag-and-drop and full showcases—with live React, Vue 3, Svelte 5, and Vanilla TS code.'}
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

                <a href={`${examplesUrl}?step=quickstart`} className="ld-index-row">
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

                <a href={`${examplesUrl}?step=edgebar-sidebars`} className="ld-index-row">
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

                <a href={`${examplesUrl}?step=group-header-actions`} className="ld-index-row">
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

                <a href={`${examplesUrl}?step=themes-and-tokens`} className="ld-index-row">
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

                <a href={`${examplesUrl}?step=view-resize-and-geometry`} className="ld-index-row">
                  <span className="ld-index-num">TRACK 5</span>
                  <div className="ld-index-main">
                    <strong className="ld-index-title">
                      {lang === 'ko' ? '외부 리사이즈 · 제어 & DnD (STEP 17–20)' : 'External Resize, Control & DnD (STEP 17–20)'}
                    </strong>
                    <span className="ld-index-summary">
                      {lang === 'ko'
                        ? '실시간 패널 리사이즈 감지(onViewResize), 외부 컨트롤러 제어, OS 로컬 파일 드롭, 외부 위젯 드래그 & 2개 실전 쇼케이스'
                        : 'Live panel resize detection (onViewResize), external controller commands, OS native file drop, external drag & 2 showcases'}
                    </span>
                  </div>
                  <ArrowRight size={15} className="ld-index-arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter lang={lang} variant="desktop" />
    </div>
  );
}

export default LandingApp;
