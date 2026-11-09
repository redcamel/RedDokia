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

let studioViewportMountSeq = 0;

export const WebGpuViewportPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sizeBadgeRef = useRef<HTMLSpanElement | null>(null);
  const frameBadgeRef = useRef<HTMLSpanElement | null>(null);
  const [mountId] = useState(() => ++studioViewportMountSeq);
  const [wireColor, setWireColor] = useState('#00CDD7');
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
    <div className="relative w-full h-full flex flex-col bg-[#0B0D13] overflow-hidden select-none">
      {/* Top Viewport Overlay HUD */}
      <div className="h-11 px-4 bg-[#12151E]/95 border-b border-[var(--rd-border)] flex items-center justify-between gap-3 z-10">
        <div className="flex items-center gap-2 text-[12px] font-mono">
          <span className="px-2.5 py-1 rounded-[6px] bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-semibold">
            Zero-Unmount Mount #{mountId}
          </span>
          <span
            ref={frameBadgeRef}
            className="px-2.5 py-1 rounded-[6px] bg-[#3574F0]/15 border border-[#3574F0]/35 text-[#70A7FF] tabular-nums"
          >
            Frame #0
          </span>
          <span
            ref={sizeBadgeRef}
            className="hidden sm:inline-block px-2.5 py-1 rounded-[6px] bg-[#1B1F2A] border border-[#2C3140] text-[#9DA3B4] tabular-nums"
          >
            60fps Canvas
          </span>
        </div>

        <div className="flex items-center gap-2">
          {(['#00CDD7', '#3574F0', '#E5A00D', '#10B981'] as const).map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setWireColor(c)}
              className={`w-4 h-4 rounded-full border cursor-pointer ${
                wireColor === c ? 'border-white scale-110' : 'border-transparent opacity-70'
              }`}
              style={{ backgroundColor: c }}
              title={`와이어프레임 컬러 변경 (${c})`}
            />
          ))}
          <span className="h-4 w-px bg-[var(--rd-border)] mx-1" />
          <button
            type="button"
            onClick={() => controller.toggleEdgeSlotDrawer('bottom')}
            className={`px-2.5 rounded-[6px] text-[12px] font-mono border transition-colors cursor-pointer ${
              isBottomDrawer
                ? 'bg-[#00CDD7]/20 border-[#00CDD7]/50 text-[#00CDD7]'
                : 'bg-[#1B1F2A] border-[#2E3442] text-[#C8CDD8]'
            }`}
          >
            {isBottomDrawer ? 'Bottom: Slide-Over Drawer' : 'Bottom: Docked Push'}
          </button>
          <button
            type="button"
            onClick={() =>
              controller.floatView('viewport-webgpu', {
                left: 160,
                top: 96,
                width: 520,
                height: 360
              })
            }
            className="px-2.5 rounded-[6px] text-[12px] font-mono bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Float 3D</span>
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 relative">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="px-3 py-2 rounded-lg bg-[#10131C]/90 border border-[#282E3D] text-[12.5px] text-[#C5CCD9]">
            💡 탭을 드래그하며 <kbd className="px-1.5 py-0.5 rounded bg-[#232836] text-[#00CDD7] font-mono">Alt</kbd> 키를 누르면 즉시 플로팅 창으로 분리(Tear-Off)됩니다.
          </div>
          <div className="px-3 py-2 rounded-lg bg-[#10131C]/90 border border-[#282E3D] text-[12px] font-mono text-[#00CDD7]">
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
    <div className="p-5 h-full overflow-auto font-mono text-[13px] bg-[#0E1017] text-[#D7DCE8] space-y-3.5">
      <div className="flex items-center justify-between border-b border-[var(--rd-border)] pb-3">
        <span className="text-[#00CDD7] font-semibold">
          // WGSL Shader Module · Entry: {entry} (F2로 탭 이름 변경 가능)
        </span>
        <button
          type="button"
          onClick={() => controller.setViewDirty(viewId, true)}
          className="px-3 rounded-[6px] bg-[#E5A00D]/20 border border-[#E5A00D]/40 text-[#E5A00D] text-[12px] cursor-pointer"
        >
          Simulate Edit (dirty ●)
        </button>
      </div>
      <pre className="leading-[1.75] text-[#B8C4D4] select-text">{`@group(0) @binding(0) var<uniform> uCamera : CameraUniforms;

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
  <div className="lab-surface-card">
    <div className="text-[11.5px] font-mono uppercase tracking-[0.04em] text-[var(--rd-text-muted)] font-semibold">
      Active Scene Entities
    </div>
    <div className="space-y-2">
      {[
        { name: 'DirectionalLight_Sun', type: 'Light' },
        { name: 'CyberRotatingCube_Mesh', type: 'Mesh' },
        { name: 'PostProcess_BloomVolume', type: 'Volume' },
        { name: 'MainPerspectiveCamera', type: 'Camera' }
      ].map(item => (
        <div
          key={item.name}
          onClick={() => controller.activateView('material-inspector')}
          className="px-3 py-2 rounded-[8px] bg-[var(--rd-group-header-bg)]/70 hover:bg-[#3574F0]/20 border border-[var(--rd-border)] flex items-center justify-between cursor-pointer transition-colors"
        >
          <span className="truncate font-medium text-[13px]">{item.name}</span>
          <span className="text-[11.5px] font-mono text-[#00CDD7]">{item.type}</span>
        </div>
      ))}
    </div>
  </div>
);

export const EntityPrefabsPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <div className="lab-surface-title">3D Prefab Library</div>
    <p className="lab-surface-text">
      재사용 가능한 3D 프리팹 및 인스턴스 컬렉션 패널입니다.
    </p>
  </div>
);

export const RenderGraphPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card font-mono text-[12.5px]">
    <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
      1. ShadowMapPass (2048×2048) · 0.42ms
    </div>
    <div className="p-2.5 rounded-lg bg-[#3574F0]/15 border border-[#3574F0]/35 text-[#70A7FF]">
      2. OpaqueForwardPass (MSAA 4x) · 1.18ms
    </div>
    <div className="p-2.5 rounded-lg bg-purple-500/15 border border-purple-500/35 text-purple-300">
      3. ACES_TonemapPass · 0.21ms
    </div>
  </div>
);

export const AssetDrawerPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const isDrawer = controller.isEdgeSlotDrawer('bottom');
  return (
    <div className="lab-surface-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="lab-surface-title">
            하단 에셋 브라우저 ({isDrawer ? 'Slide-Over Drawer 모드' : 'Pinned Grid 모드'})
          </div>
          <p className="text-[13px] text-[var(--rd-text-muted)]">
            Slide-Over Drawer 모드에서는 이 패널의 상단 테두리를 드래그해 리사이즈해도 3D 뷰포트가 0px도 리사이즈되지 않습니다.
          </p>
        </div>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlotDrawer('bottom')}
          className="px-3.5 rounded-[8px] text-[12.5px] font-mono bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/40 text-[#00CDD7] cursor-pointer"
        >
          {isDrawer ? 'Pinned 모드로 전환' : 'Slide-Over 드로어로 전환'}
        </button>
      </div>
    </div>
  );
};

export const GpuProfilerPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card font-mono text-[13px] text-[var(--rd-text-muted)]">
    VRAM Allocation: 148.4 MB · Draw Calls: 12 · Zero-Allocation Frame Loop Active
  </div>
);

export const MaterialInspectorPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <div className="lab-surface-title">PBR Metallic-Roughness</div>
    <div className="space-y-3">
      {[
        { label: 'Metallic', value: '0.85' },
        { label: 'Roughness', value: '0.18' },
        { label: 'Emissive Intensity', value: '2.40' }
      ].map(prop => (
        <div key={prop.label} className="space-y-1.5">
          <div className="flex justify-between text-[12.5px] font-mono text-[var(--rd-text-muted)]">
            <span>{prop.label}</span>
            <span className="text-[#00CDD7]">{prop.value}</span>
          </div>
          <div className="h-2 rounded-full bg-[var(--rd-border)] overflow-hidden">
            <div className="h-full w-3/4 bg-[#3574F0]" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const LightingEnvPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <div className="lab-surface-title">HDRI &amp; Environment</div>
    <p className="lab-surface-text">
      HDRI Skybox &amp; Volumetric Fog 설정 패널입니다.
    </p>
  </div>
);
