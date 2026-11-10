import React, { useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';

// Zero-Allocation 3D Cube 정점 및 엣지 정적 버퍼 (매 프레임 힙 할당 0)
const CUBE_VERTICES = new Float32Array([
  -1, -1, -1,  1, -1, -1,  1,  1, -1, -1,  1, -1,
  -1, -1,  1,  1, -1,  1,  1,  1,  1, -1,  1,  1
]);
const CUBE_EDGES = new Uint8Array([
  0, 1, 1, 2, 2, 3, 3, 0,
  4, 5, 5, 6, 6, 7, 7, 4,
  0, 4, 1, 5, 2, 6, 3, 7
]);
const PROJ_BUFFER = new Float32Array(16);

const WIRE_COLORS = ['#fdb48d', '#3574F0', '#00CDD7', '#10B981'] as const;
type WireColor = (typeof WIRE_COLORS)[number];

const SCENE_ENTITIES = [
  { name: 'DirectionalLight_Sun', type: 'Light' },
  { name: 'CyberRotatingCube_Mesh', type: 'Mesh' },
  { name: 'PostProcess_BloomVolume', type: 'Volume' },
  { name: 'MainPerspectiveCamera', type: 'Camera' }
] as const;

const MATERIAL_PROPERTIES: ReadonlyArray<{
  label: string;
  value: string;
  fillStyle: React.CSSProperties;
}> = [
  {
    label: 'Metallic',
    value: '0.85',
    fillStyle: {
      height: '100%',
      width: '85%',
      borderRadius: 999,
      backgroundColor: 'var(--rd-accent)'
    }
  },
  {
    label: 'Roughness',
    value: '0.18',
    fillStyle: {
      height: '100%',
      width: '18%',
      borderRadius: 999,
      backgroundColor: 'var(--rd-accent)'
    }
  },
  {
    label: 'Emissive Intensity',
    value: '2.40',
    fillStyle: {
      height: '100%',
      width: '76%',
      borderRadius: 999,
      backgroundColor: 'var(--rd-accent)'
    }
  }
];

const FLOAT_VIEWPORT_RECT = {
  left: 160,
  top: 96,
  width: 520,
  height: 360
};

// ============================================================================
// Static Module-Level Styles (Zero-Allocation per Render)
// ============================================================================

// 3D Stage Viewport (Intentionally dark #0B0D13 canvas & dark translucent HUD)
const VIEWPORT_ROOT_STYLE: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#0B0D13',
  overflow: 'hidden',
  userSelect: 'none'
};

const VIEWPORT_TOP_HUD_STYLE: React.CSSProperties = {
  minHeight: 46,
  padding: '6px 14px',
  backgroundColor: 'rgba(18, 21, 30, 0.92)',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
  zIndex: 10
};

const VIEWPORT_BADGE_ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 8,
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12.5
};

const MOUNT_BADGE_STYLE: React.CSSProperties = {
  padding: '4px 10px',
  borderRadius: 6,
  backgroundColor: 'rgba(16, 185, 129, 0.16)',
  border: '1px solid rgba(16, 185, 129, 0.42)',
  color: '#6EE7B7',
  fontSize: 12.5,
  fontWeight: 600
};

const FRAME_BADGE_STYLE: React.CSSProperties = {
  padding: '4px 10px',
  borderRadius: 6,
  backgroundColor: 'rgba(53, 116, 240, 0.16)',
  border: '1px solid rgba(53, 116, 240, 0.4)',
  color: '#70A7FF',
  fontSize: 12.5,
  fontVariantNumeric: 'tabular-nums'
};

const FPS_BADGE_STYLE: React.CSSProperties = {
  padding: '4px 10px',
  borderRadius: 6,
  backgroundColor: 'rgba(27, 31, 42, 0.92)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  color: '#9DA3B4',
  fontSize: 12.5,
  fontVariantNumeric: 'tabular-nums'
};

const VIEWPORT_CONTROLS_ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 6
};

const SWATCH_BTN_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 32,
  minHeight: 32,
  padding: 6,
  borderRadius: 6,
  border: '1px solid transparent',
  backgroundColor: 'transparent',
  cursor: 'pointer'
};

const SWATCH_BTN_ACTIVE_STYLE: React.CSSProperties = {
  ...SWATCH_BTN_STYLE,
  border: '1px solid rgba(255, 255, 255, 0.35)',
  backgroundColor: 'rgba(255, 255, 255, 0.08)'
};

const SWATCH_DOT_STYLES: Record<WireColor, React.CSSProperties> = {
  '#fdb48d': {
    width: 16,
    height: 16,
    borderRadius: 999,
    backgroundColor: '#fdb48d',
    boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.35)'
  },
  '#3574F0': {
    width: 16,
    height: 16,
    borderRadius: 999,
    backgroundColor: '#3574F0',
    boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.35)'
  },
  '#00CDD7': {
    width: 16,
    height: 16,
    borderRadius: 999,
    backgroundColor: '#00CDD7',
    boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.35)'
  },
  '#10B981': {
    width: 16,
    height: 16,
    borderRadius: 999,
    backgroundColor: '#10B981',
    boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.35)'
  }
};

const HUD_DIVIDER_STYLE: React.CSSProperties = {
  width: 1,
  height: 18,
  backgroundColor: 'rgba(255, 255, 255, 0.14)',
  margin: '0 4px'
};

const HUD_DRAWER_ACTIVE_BTN_STYLE: React.CSSProperties = {
  minHeight: 32,
  padding: '6px 12px',
  borderRadius: 6,
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  backgroundColor: 'rgba(0, 205, 215, 0.18)',
  border: '1px solid rgba(0, 205, 215, 0.5)',
  color: '#00CDD7',
  cursor: 'pointer'
};

const HUD_DRAWER_DOCKED_BTN_STYLE: React.CSSProperties = {
  minHeight: 32,
  padding: '6px 12px',
  borderRadius: 6,
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  backgroundColor: 'rgba(27, 31, 42, 0.92)',
  border: '1px solid rgba(255, 255, 255, 0.16)',
  color: '#D4DAE6',
  cursor: 'pointer'
};

const HUD_FLOAT_BTN_STYLE: React.CSSProperties = {
  minHeight: 32,
  padding: '6px 12px',
  borderRadius: 6,
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  backgroundColor: 'rgba(53, 116, 240, 0.22)',
  border: '1px solid rgba(53, 116, 240, 0.48)',
  color: '#70A7FF',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  cursor: 'pointer'
};

const CANVAS_STAGE_STYLE: React.CSSProperties = {
  flex: 1,
  minHeight: 0,
  position: 'relative'
};

const CANVAS_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'block'
};

const VIEWPORT_BOTTOM_HUD_ROW_STYLE: React.CSSProperties = {
  position: 'absolute',
  bottom: 12,
  left: 12,
  right: 12,
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 8,
  pointerEvents: 'none'
};

const VIEWPORT_TIP_PILL_STYLE: React.CSSProperties = {
  padding: '8px 14px',
  borderRadius: 8,
  backgroundColor: 'rgba(18, 21, 30, 0.92)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  fontSize: 13.5,
  lineHeight: 1.45,
  color: '#D4DAE6'
};

const VIEWPORT_KBD_STYLE: React.CSSProperties = {
  padding: '2px 6px',
  borderRadius: 4,
  backgroundColor: '#232836',
  color: '#00CDD7',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12.5
};

const VIEWPORT_SHORTCUT_PILL_STYLE: React.CSSProperties = {
  padding: '8px 14px',
  borderRadius: 8,
  backgroundColor: 'rgba(18, 21, 30, 0.92)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12.5,
  lineHeight: 1.45,
  color: '#00CDD7'
};

// Theme-Adaptive Workbench Panel Surfaces (--rd-*)
const SHADER_EDITOR_SURFACE_STYLE: React.CSSProperties = {
  padding: 20,
  height: '100%',
  overflow: 'auto',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13.5,
  backgroundColor: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 14
};

const SHADER_HEADER_ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
  borderBottom: '1px solid var(--rd-border)',
  paddingBottom: 12
};

const SHADER_HEADER_COMMENT_STYLE: React.CSSProperties = {
  color: 'var(--rd-accent-teal)',
  fontWeight: 600,
  fontSize: 13.5
};

const SIMULATE_DIRTY_BTN_STYLE: React.CSSProperties = {
  minHeight: 32,
  padding: '6px 12px',
  borderRadius: 7,
  backgroundColor: 'color-mix(in srgb, var(--rd-color-warning) 16%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-color-warning) 42%, transparent)',
  color: 'var(--rd-color-warning)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer'
};

const SHADER_CODE_PRE_STYLE: React.CSSProperties = {
  margin: 0,
  lineHeight: 1.75,
  fontSize: 13.5,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-main)',
  userSelect: 'text',
  whiteSpace: 'pre-wrap'
};

const PANEL_SURFACE_STYLE: React.CSSProperties = {
  height: '100%',
  overflow: 'auto',
  padding: 16,
  backgroundColor: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 12
};

const PANEL_TITLE_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.35,
  color: 'var(--rd-text-main)'
};

const PANEL_BODY_TEXT_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)'
};

const SECTION_EYEBROW_STYLE: React.CSSProperties = {
  fontSize: 12,
  fontFamily: 'var(--rd-font-mono)',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  color: 'var(--rd-text-muted)',
  fontWeight: 600
};

const VERTICAL_LIST_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8
};

const ENTITY_ITEM_BTN_STYLE: React.CSSProperties = {
  width: '100%',
  minHeight: 36,
  padding: '8px 14px',
  borderRadius: 8,
  backgroundColor: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-sans)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
  cursor: 'pointer',
  textAlign: 'left'
};

const ENTITY_NAME_STYLE: React.CSSProperties = {
  fontSize: 14,
  fontWeight: 500,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
};

const ENTITY_TYPE_BADGE_STYLE: React.CSSProperties = {
  fontSize: 12,
  fontFamily: 'var(--rd-font-mono)',
  fontWeight: 600,
  color: 'var(--rd-accent-teal)',
  flexShrink: 0
};

const RENDER_GRAPH_SURFACE_STYLE: React.CSSProperties = {
  ...PANEL_SURFACE_STYLE,
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13
};

const PASS_SHADOW_STYLE: React.CSSProperties = {
  padding: '10px 14px',
  borderRadius: 8,
  backgroundColor: 'color-mix(in srgb, var(--rd-color-success) 14%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-color-success) 38%, transparent)',
  color: 'var(--rd-color-success)',
  fontSize: 13
};

const PASS_FORWARD_STYLE: React.CSSProperties = {
  padding: '10px 14px',
  borderRadius: 8,
  backgroundColor: 'color-mix(in srgb, var(--rd-accent) 14%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-accent) 38%, transparent)',
  color: 'var(--rd-accent)',
  fontSize: 13
};

const PASS_TONEMAP_STYLE: React.CSSProperties = {
  padding: '10px 14px',
  borderRadius: 8,
  backgroundColor: 'color-mix(in srgb, var(--rd-accent-teal) 14%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-accent-teal) 38%, transparent)',
  color: 'var(--rd-accent-teal)',
  fontSize: 13
};

const DRAWER_HEADER_WRAP_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12
};

const DRAWER_COPY_GROUP_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  flex: '1 1 320px'
};

const DRAWER_TOGGLE_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  fontWeight: 600,
  backgroundColor: 'color-mix(in srgb, var(--rd-accent-teal) 16%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-accent-teal) 42%, transparent)',
  color: 'var(--rd-accent-teal)',
  cursor: 'pointer'
};

const PROFILER_SURFACE_STYLE: React.CSSProperties = {
  ...PANEL_SURFACE_STYLE,
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  color: 'var(--rd-text-muted)'
};

const INSPECTOR_LIST_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 14
};

const INSPECTOR_ITEM_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 6
};

const INSPECTOR_LABEL_ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: 12.5,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-muted)'
};

const INSPECTOR_VALUE_STYLE: React.CSSProperties = {
  color: 'var(--rd-accent-teal)',
  fontWeight: 600
};

const INSPECTOR_TRACK_STYLE: React.CSSProperties = {
  height: 8,
  borderRadius: 999,
  backgroundColor: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  overflow: 'hidden'
};

let studioViewportMountSeq = 0;

export const WebGpuViewportPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameBadgeRef = useRef<HTMLSpanElement | null>(null);
  const [mountId] = useState(() => ++studioViewportMountSeq);
  const [wireColor, setWireColor] = useState<WireColor>('#fdb48d');
  const wireColorRef = useRef(wireColor);
  wireColorRef.current = wireColor;

  useEffect(() => {
    let rafId = 0;
    let frameCount = 0;
    let angle = 0;

    const renderFrame = () => {
      frameCount += 1;
      angle += 0.018;
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#0B0D13';
          ctx.fillRect(0, 0, w, h);

          // 배경 그리드
          ctx.strokeStyle = 'rgba(53, 116, 240, 0.12)';
          ctx.lineWidth = 1;
          const step = 32;
          for (let x = (w % step) * 0.5; x < w; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
          }
          for (let y = (h % step) * 0.5; y < h; y += step) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
          }

          // 정적 버퍼 기반 3D 회전 투영 (Zero-GC)
          const cosY = Math.cos(angle);
          const sinY = Math.sin(angle);
          const cosX = Math.cos(angle * 0.65);
          const sinX = Math.sin(angle * 0.65);
          const scale = Math.min(w, h) * 0.26;
          const cx = w * 0.5;
          const cy = h * 0.5;

          for (let i = 0; i < 8; i++) {
            const vx = CUBE_VERTICES[i * 3];
            const vy = CUBE_VERTICES[i * 3 + 1];
            const vz = CUBE_VERTICES[i * 3 + 2];

            const rx = vx * cosY - vz * sinY;
            const rz = vx * sinY + vz * cosY;
            const ry = vy * cosX - rz * sinX;
            const rz2 = vy * sinX + rz * cosX;

            const perspective = 3.2 / (3.2 + rz2 * 0.45);
            PROJ_BUFFER[i * 2] = cx + rx * scale * perspective;
            PROJ_BUFFER[i * 2 + 1] = cy + ry * scale * perspective;
          }

          ctx.strokeStyle = wireColorRef.current;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let e = 0; e < CUBE_EDGES.length; e += 2) {
            const a = CUBE_EDGES[e];
            const b = CUBE_EDGES[e + 1];
            ctx.moveTo(PROJ_BUFFER[a * 2], PROJ_BUFFER[a * 2 + 1]);
            ctx.lineTo(PROJ_BUFFER[b * 2], PROJ_BUFFER[b * 2 + 1]);
          }
          ctx.stroke();
        }
      }

      if (frameBadgeRef.current && (frameCount & 7) === 0) {
        frameBadgeRef.current.textContent = `Frame #${frameCount}`;
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const isBottomDrawer = controller.isEdgeSlotDrawer('bottom');

  return (
    <div style={VIEWPORT_ROOT_STYLE}>
      {/* Top Viewport Overlay HUD */}
      <div style={VIEWPORT_TOP_HUD_STYLE}>
        <div style={VIEWPORT_BADGE_ROW_STYLE}>
          <span style={MOUNT_BADGE_STYLE}>Zero-Unmount Mount #{mountId}</span>
          <span ref={frameBadgeRef} style={FRAME_BADGE_STYLE}>
            Frame #0
          </span>
          <span style={FPS_BADGE_STYLE}>60fps Canvas</span>
        </div>

        <div style={VIEWPORT_CONTROLS_ROW_STYLE}>
          {WIRE_COLORS.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setWireColor(c)}
              style={wireColor === c ? SWATCH_BTN_ACTIVE_STYLE : SWATCH_BTN_STYLE}
              title={`와이어프레임 컬러 변경 (${c})`}
            >
              <span style={SWATCH_DOT_STYLES[c]} />
            </button>
          ))}
          <span style={HUD_DIVIDER_STYLE} />
          <button
            type="button"
            onClick={() => controller.toggleEdgeSlotDrawer('bottom')}
            style={
              isBottomDrawer
                ? HUD_DRAWER_ACTIVE_BTN_STYLE
                : HUD_DRAWER_DOCKED_BTN_STYLE
            }
          >
            {isBottomDrawer ? 'Bottom: Slide-Over Drawer' : 'Bottom: Docked Push'}
          </button>
          <button
            type="button"
            onClick={() =>
              controller.floatView('viewport-webgpu', FLOAT_VIEWPORT_RECT)
            }
            style={HUD_FLOAT_BTN_STYLE}
          >
            <Maximize2 size={14} />
            <span>Float 3D</span>
          </button>
        </div>
      </div>

      <div style={CANVAS_STAGE_STYLE}>
        <canvas ref={canvasRef} style={CANVAS_STYLE} />
        <div style={VIEWPORT_BOTTOM_HUD_ROW_STYLE}>
          <div style={VIEWPORT_TIP_PILL_STYLE}>
            💡 탭을 드래그하며 <kbd style={VIEWPORT_KBD_STYLE}>Alt</kbd> 키를 누르면 즉시 플로팅 창으로 분리(Tear-Off)됩니다.
          </div>
          <div style={VIEWPORT_SHORTCUT_PILL_STYLE}>
            Undo: Alt+Z · Redo: Alt+Shift+Z
          </div>
        </div>
      </div>
    </div>
  );
};

export const ShaderPbrMainPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  controller,
  params
}) => {
  const entry = (params?.entryPoint as string) || 'fs_main';
  return (
    <div style={SHADER_EDITOR_SURFACE_STYLE}>
      <div style={SHADER_HEADER_ROW_STYLE}>
        <span style={SHADER_HEADER_COMMENT_STYLE}>
          // WGSL Shader Module · Entry: {entry} (F2로 탭 이름 변경 가능)
        </span>
        <button
          type="button"
          onClick={() => controller.setViewDirty(viewId, true)}
          style={SIMULATE_DIRTY_BTN_STYLE}
        >
          Simulate Edit (dirty ●)
        </button>
      </div>
      <pre style={SHADER_CODE_PRE_STYLE}>{`@group(0) @binding(0) var<uniform> uCamera : CameraUniforms;

@fragment
fn ${entry}(@location(0) worldNormal : vec3<f32>) -> @location(0) vec4<f32> {
  let n = normalize(worldNormal);
  let lightDir = normalize(vec3<f32>(0.45, 0.85, 0.35));
  let ndotl = max(dot(n, lightDir), 0.12);
  return vec4<f32>(vec3<f32>(0.0, 0.80, 0.84) * ndotl, 1.0);
}`}</pre>
    </div>
  );
};

export const SceneHierarchyPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div style={PANEL_SURFACE_STYLE}>
    <div style={SECTION_EYEBROW_STYLE}>Active Scene Entities</div>
    <div style={VERTICAL_LIST_STYLE}>
      {SCENE_ENTITIES.map(item => (
        <button
          key={item.name}
          type="button"
          onClick={() => controller.activateView('material-inspector')}
          style={ENTITY_ITEM_BTN_STYLE}
        >
          <span style={ENTITY_NAME_STYLE}>{item.name}</span>
          <span style={ENTITY_TYPE_BADGE_STYLE}>{item.type}</span>
        </button>
      ))}
    </div>
  </div>
);

export const EntityPrefabsPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={PANEL_SURFACE_STYLE}>
    <div style={PANEL_TITLE_STYLE}>3D Prefab Library</div>
    <p style={PANEL_BODY_TEXT_STYLE}>
      재사용 가능한 3D 프리팹 및 인스턴스 컬렉션 패널입니다.
    </p>
  </div>
);

export const RenderGraphPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={RENDER_GRAPH_SURFACE_STYLE}>
    <div style={PASS_SHADOW_STYLE}>
      1. ShadowMapPass (2048×2048) · 0.42ms
    </div>
    <div style={PASS_FORWARD_STYLE}>
      2. OpaqueForwardPass (MSAA 4x) · 1.18ms
    </div>
    <div style={PASS_TONEMAP_STYLE}>
      3. ACES_TonemapPass · 0.21ms
    </div>
  </div>
);

export const AssetDrawerPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const isDrawer = controller.isEdgeSlotDrawer('bottom');
  return (
    <div style={PANEL_SURFACE_STYLE}>
      <div style={DRAWER_HEADER_WRAP_STYLE}>
        <div style={DRAWER_COPY_GROUP_STYLE}>
          <div style={PANEL_TITLE_STYLE}>
            하단 에셋 브라우저 ({isDrawer ? 'Slide-Over Drawer 모드' : 'Pinned Grid 모드'})
          </div>
          <p style={PANEL_BODY_TEXT_STYLE}>
            Slide-Over Drawer 모드에서는 이 패널의 상단 테두리를 드래그해 리사이즈해도 3D 뷰포트가 0px도 리사이즈되지 않습니다.
          </p>
        </div>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlotDrawer('bottom')}
          style={DRAWER_TOGGLE_BTN_STYLE}
        >
          {isDrawer ? 'Pinned 모드로 전환' : 'Slide-Over 드로어로 전환'}
        </button>
      </div>
    </div>
  );
};

export const GpuProfilerPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={PROFILER_SURFACE_STYLE}>
    VRAM Allocation: 148.4 MB · Draw Calls: 12 · Zero-Allocation Frame Loop Active
  </div>
);

export const MaterialInspectorPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={PANEL_SURFACE_STYLE}>
    <div style={PANEL_TITLE_STYLE}>PBR Metallic-Roughness</div>
    <div style={INSPECTOR_LIST_STYLE}>
      {MATERIAL_PROPERTIES.map(prop => (
        <div key={prop.label} style={INSPECTOR_ITEM_STYLE}>
          <div style={INSPECTOR_LABEL_ROW_STYLE}>
            <span>{prop.label}</span>
            <span style={INSPECTOR_VALUE_STYLE}>{prop.value}</span>
          </div>
          <div style={INSPECTOR_TRACK_STYLE}>
            <div style={prop.fillStyle} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const LightingEnvPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={PANEL_SURFACE_STYLE}>
    <div style={PANEL_TITLE_STYLE}>HDRI &amp; Environment</div>
    <p style={PANEL_BODY_TEXT_STYLE}>
      HDRI Skybox &amp; Volumetric Fog 설정 패널입니다.
    </p>
  </div>
);
