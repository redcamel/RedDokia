import { useEffect, useRef } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../redgpuStudio.css';
import {
  getStudioState,
  subscribeStudioState,
  updateLiveFrameMetrics,
  updateStudioState,
} from '../studioState';

// [EN] Official RedGPU ESM bundle hosted on GitHub Pages.
// [KO] GitHub Pages에서 제공되는 공식 RedGPU ESM 번들 경로입니다.
const REDGPU_ESM_URL = 'https://redcamel.github.io/RedGPU/dist/index.js';

function getKnotKey(s: ReturnType<typeof getStudioState>): string {
  return `${s.knotRadius}|${s.knotTube}|${s.knotTubularSegments}|${s.knotRadialSegments}|${s.knotP}|${s.knotQ}`;
}

/**
 * [EN] RedGPU WebGPU 3D Viewport panel — initializes RedGPU once and preserves its GPUDevice, buffers, and render loop across Grid, Floating, and OS Pop-out windows.
 * [KO] RedGPU WebGPU 3D 뷰포트 패널 — RedGPU를 단 1회 초기화하고 그리드·플로팅·OS 팝아웃 전환 시에도 GPUDevice와 버퍼, 렌더 루프를 그대로 유지합니다.
 */
export default function RedGPUViewportPanel({
  width,
  height,
  isFloating,
  isPopout,
}: RedDokiaViewRenderProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextRef = useRef<any>(null);
  const mountedRef = useRef(false);

  // [EN] Resize the existing RedGPU context whenever panel dimensions or host surface change.
  // [KO] 패널 크기나 호스트 서피스(그리드/플로팅/팝아웃)가 변경될 때 기존 RedGPU 컨텍스트 크기만 갱신합니다.
  useEffect(() => {
    contextRef.current?.setSize?.('100%', '100%');
  }, [width, height, isFloating, isPopout]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || mountedRef.current) return;
    mountedRef.current = true;

    updateStudioState({ mountCount: getStudioState().mountCount + 1 });

    let disposed = false;
    let knotKey = getKnotKey(getStudioState());
    let unsubStore: (() => void) | null = null;

    // [EN] Load RedGPU and initialize the WebGPU context on the persistent <canvas>.
    // [KO] 영구 보존되는 <canvas>에 RedGPU를 로드하고 WebGPU 컨텍스트를 초기화합니다.
    void import(/* @vite-ignore */ REDGPU_ESM_URL).then((RedGPU: any) => {
      if (disposed) return;

      RedGPU.init(canvas, (redGPUContext: any) => {
        if (disposed) {
          redGPUContext.destroy?.();
          return;
        }
        contextRef.current = redGPUContext;

        const st = getStudioState();
        redGPUContext.backgroundColor = new RedGPU.Color.ColorRGBA(7, 10, 18, 1);

        // [EN] 1. OrbitController, Scene, and View3D (with built-in HDR Bloom enabled)
        // [KO] 1. OrbitController, Scene, View3D 생성 및 내장 HDR 블룸(Bloom) 기본 활성화
        const orbitController = new RedGPU.Camera.OrbitController(redGPUContext);
        orbitController.distance = 10.5;
        orbitController.tilt = -25;
        orbitController.pan = 35;

        const scene = new RedGPU.Display.Scene();
        const view = new RedGPU.Display.View3D(
          redGPUContext,
          scene,
          orbitController
        );
        view.grid = st.showGrid;
        view.axis = st.showAxis;
        view.builtInEffectManager.useBloom = true;
        redGPUContext.addView(view);

        // [EN] 2. DirectionalLight controlled via spherical coordinates (azimuth, elevation), lux, and intensityMultiplier
        // [KO] 2. 구면 좌표(azimuth, elevation), 조도(lux), 강도 배율(intensityMultiplier)을 사용하는 DirectionalLight 추가
        const light = new RedGPU.Light.DirectionalLight(
          [-1, -1, -1],
          st.lightColor,
          st.lightLux
        );
        light.azimuth = st.lightAzimuth;
        light.elevation = st.lightElevation;
        light.intensityMultiplier = st.lightIntensityMultiplier;
        scene.lightManager.addDirectionalLight(light);

        // [EN] 3. TorusKnot Geometry & PhongMaterial Mesh
        // [KO] 3. TorusKnot 지오메트리 및 PhongMaterial 메시 생성
        const material = new RedGPU.Material.PhongMaterial(
          redGPUContext,
          st.primaryColor
        );
        material.emissiveColor.setColorByHEX(st.emissiveColor);
        material.emissiveStrength = st.emissiveStrength;
        material.metallic = st.metallic;
        material.roughness = st.roughness;
        material.opacity = st.opacity;

        const createKnot = (s: typeof st) =>
          new RedGPU.Primitive.TorusKnot(
            redGPUContext,
            s.knotRadius,
            s.knotTube,
            s.knotTubularSegments,
            s.knotRadialSegments,
            s.knotP,
            s.knotQ
          );

        const mesh = new RedGPU.Display.Mesh(
          redGPUContext,
          createKnot(st),
          material
        );
        scene.addChild(mesh);

        updateStudioState({ gpuAlive: true });

        // [EN] 4. Apply Inspector slider updates directly to live RedGPU GPU resources
        // [KO] 4. 인스펙터 슬라이더 변경 사항을 살아있는 RedGPU 리소스에 실시간 반영
        unsubStore = subscribeStudioState(() => {
          const next = getStudioState();
          view.grid = next.showGrid;
          view.axis = next.showAxis;

          material.color.setColorByHEX(next.primaryColor);
          material.emissiveColor.setColorByHEX(next.emissiveColor);
          material.emissiveStrength = next.emissiveStrength;
          material.metallic = next.metallic;
          material.roughness = next.roughness;
          material.opacity = next.opacity;
          material.transparent = next.opacity < 0.99;

          light.color.setColorByHEX(next.lightColor);
          light.azimuth = next.lightAzimuth;
          light.elevation = next.lightElevation;
          light.lux = next.lightLux;
          light.intensityMultiplier = next.lightIntensityMultiplier;

          const nextKey = getKnotKey(next);
          if (knotKey !== nextKey) {
            knotKey = nextKey;
            mesh.geometry = createKnot(next);
          }
        });

        // [EN] 5. Start continuous WebGPU render loop
        // [KO] 5. 연속 WebGPU 렌더 루프 시작
        let frameCount = 0;
        let framesSinceFps = 0;
        let lastFpsTime = performance.now();

        const renderer = new RedGPU.Renderer();
        renderer.start(redGPUContext, (time: number) => {
          if (disposed) return;
          frameCount += 1;
          framesSinceFps += 1;

          mesh.rotationX += 0.45;
          mesh.rotationY += 0.85;

          if (time - lastFpsTime >= 500) {
            const fps = Math.round(
              (framesSinceFps * 1000) / Math.max(1, time - lastFpsTime)
            );
            updateLiveFrameMetrics(frameCount, `${fps} FPS`);
            lastFpsTime = time;
            framesSinceFps = 0;
          } else {
            updateLiveFrameMetrics(frameCount);
          }
        });
      });
    });

    const resizeObs = new ResizeObserver(() => {
      contextRef.current?.setSize?.('100%', '100%');
    });
    resizeObs.observe(wrap);

    return () => {
      queueMicrotask(() => {
        if (canvas.isConnected) return;
        disposed = true;
        mountedRef.current = false;
        unsubStore?.();
        resizeObs.disconnect();
        contextRef.current?.destroy?.();
        contextRef.current = null;
        updateStudioState({
          unmountCount: getStudioState().unmountCount + 1,
        });
      });
    };
  }, []);

  return (
    <div className="rg-viewport-root">
      <div ref={wrapRef} className="rg-viewport-canvas-wrap">
        <canvas
          ref={canvasRef}
          data-testid="redgpu-webgpu-canvas"
          className="rg-viewport-canvas"
        />
        <div className="rg-viewport-hint">
          <strong>Drag</strong>: Orbit · <strong>Wheel</strong>: Zoom ·{' '}
          <span className="rg-viewport-hint-sub">RedGPU</span>
        </div>
      </div>
    </div>
  );
}
