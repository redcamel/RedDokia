import React, { useEffect, useRef, useState } from 'react';
import type { LandingLang } from './landingShared';

const REDGPU_CDN_URL = 'https://redcamel.github.io/RedGPU/dist/index.js';

let redGpuModulePromise: Promise<any> | null = null;

function loadRedGpuOnDemand(): Promise<any> {
  if (!redGpuModulePromise) {
    redGpuModulePromise = import(/* @vite-ignore */ REDGPU_CDN_URL);
  }
  return redGpuModulePromise;
}

export type OrbGeometryType = 'sphere' | 'box' | 'torusKnot' | 'cone';
export type RingGeometryType = 'torus' | 'torusKnot' | 'cylinder';

export interface RedGpuViewportState {
  orbGeometry: OrbGeometryType;
  orbColor: string;
  orbScale: number;
  ringGeometry: RingGeometryType;
  ringColor: string;
  ringScale: number;
  speed: number;
  showGrid: boolean;
  showAxis: boolean;
  lightColor: string;
  lightIntensity: number;
}

interface RedGpuViewportProps {
  state: RedGpuViewportState;
  isDark: boolean;
  lang: LandingLang;
  width: number;
  height: number;
}

interface RedGpuRuntimeHandle {
  RedGPU: any;
  context: any;
  renderer: any;
  view: any;
  orbMesh: any;
  orbMaterial: any;
  ringA: any;
  ringB: any;
  ringMaterial: any;
  dirLight: any;
  geoCache: Map<string, any>;
  lastOrbGeo: OrbGeometryType;
  lastOrbColor: string;
  lastRingGeo: RingGeometryType;
  lastRingColor: string;
  lastIsDark: boolean;
  lastShowGrid: boolean;
  lastShowAxis: boolean;
  lastLightColor: string;
  lastLightIntensity: number;
}

function getOrCreateGeometry(
  RedGPU: any,
  ctx: any,
  cache: Map<string, any>,
  key: string
): any {
  const existing = cache.get(key);
  if (existing) return existing;

  let geo: any;
  switch (key) {
    case 'orb:sphere':
      geo = new RedGPU.Primitive.Sphere(ctx, 1.05, 48, 32);
      break;
    case 'orb:box':
      geo = new RedGPU.Primitive.Box(ctx, 1.65, 1.65, 1.65, 2, 2, 2);
      break;
    case 'orb:torusKnot':
      geo = new RedGPU.Primitive.TorusKnot(ctx, 0.85, 0.25, 128, 24);
      break;
    case 'orb:cone':
      geo = new RedGPU.Primitive.Cone(ctx, 1.05, 2.0, 48, 1);
      break;
    case 'ring:torus':
      // radialSegments = 96 (outer ring smoothness), tubularSegments = 32 (tube cross-section)
      geo = new RedGPU.Primitive.Torus(ctx, 1.95, 0.065, 96, 32);
      break;
    case 'ring:torusKnot':
      geo = new RedGPU.Primitive.TorusKnot(ctx, 1.75, 0.055, 160, 20);
      break;
    case 'ring:cylinder':
      geo = new RedGPU.Primitive.Cylinder(ctx, 1.95, 1.95, 0.08, 72, 1);
      break;
    default:
      geo = new RedGPU.Primitive.Sphere(ctx, 1.05, 48, 32);
  }
  cache.set(key, geo);
  return geo;
}

/**
 * [EN] On-demand RedGPU WebGPU 3D viewport mounted inside the desktop Landing Page live docking preview.
 * [KO] 데스크탑 랜딩 페이지의 라이브 도킹 프리뷰 내부에 온디맨드로 마운트되는 RedGPU WebGPU 3D 뷰포트입니다.
 */
export const RedGpuViewport: React.FC<RedGpuViewportProps> = ({
  state,
  isDark,
  lang,
  width,
  height,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const runtimeRef = useRef<RedGpuRuntimeHandle | null>(null);
  const stateRef = useRef<RedGpuViewportState>(state);
  const isDarkRef = useRef<boolean>(isDark);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorText, setErrorText] = useState<string>('');

  stateRef.current = state;
  isDarkRef.current = isDark;

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    let disposed = false;

    const initEngine = async () => {
      try {
        const RedGPU = await loadRedGpuOnDemand();
        if (disposed) return;

        RedGPU.init(
          canvas,
          (redGPUContext: any) => {
            if (disposed) {
              redGPUContext.destroy?.();
              return;
            }

            const rect = host.getBoundingClientRect();
            const initW = Math.max(1, Math.round(rect.width || 420));
            const initH = Math.max(1, Math.round(rect.height || 260));
            redGPUContext.setSize?.(initW, initH);
            redGPUContext.backgroundColor?.setColorByHEX?.(
              isDarkRef.current ? '#0d1118' : '#f1f5f9'
            );

            const camera = new RedGPU.Camera.OrbitController(redGPUContext);
            camera.distance = 6.2;
            camera.tilt = -22;
            camera.speedDistance = 0.25;

            const scene = new RedGPU.Display.Scene();
            const initial = stateRef.current;
            const geoCache = new Map<string, any>();

            const dirLight = new RedGPU.Light.DirectionalLight();
            dirLight.direction = [-1, -1.2, -0.8];
            dirLight.intensity = initial.lightIntensity;
            dirLight.color?.setColorByHEX?.(initial.lightColor);
            scene.lightManager?.addDirectionalLight?.(dirLight);

            const orbGeo = getOrCreateGeometry(
              RedGPU,
              redGPUContext,
              geoCache,
              `orb:${initial.orbGeometry}`
            );
            const orbMaterial = new RedGPU.Material.PhongMaterial(
              redGPUContext,
              initial.orbColor
            );
            orbMaterial.shininess = 48;
            const orbMesh = new RedGPU.Display.Mesh(
              redGPUContext,
              orbGeo,
              orbMaterial
            );
            scene.addChild(orbMesh);

            const ringGeo = getOrCreateGeometry(
              RedGPU,
              redGPUContext,
              geoCache,
              `ring:${initial.ringGeometry}`
            );
            const ringMaterial = new RedGPU.Material.PhongMaterial(
              redGPUContext,
              initial.ringColor
            );
            ringMaterial.shininess = 64;

            const ringA = new RedGPU.Display.Mesh(
              redGPUContext,
              ringGeo,
              ringMaterial
            );
            ringA.rotationX = 68;
            ringA.rotationZ = -24;
            scene.addChild(ringA);

            const ringB = new RedGPU.Display.Mesh(
              redGPUContext,
              ringGeo,
              ringMaterial
            );
            ringB.rotationX = 112;
            ringB.rotationY = 36;
            scene.addChild(ringB);

            const view = new RedGPU.Display.View3D(redGPUContext, scene, camera);
            view.grid = initial.showGrid;
            view.axis = initial.showAxis;
            redGPUContext.addView(view);

            const renderer = new RedGPU.Renderer();
            const handle: RedGpuRuntimeHandle = {
              RedGPU,
              context: redGPUContext,
              renderer,
              view,
              orbMesh,
              orbMaterial,
              ringA,
              ringB,
              ringMaterial,
              dirLight,
              geoCache,
              lastOrbGeo: initial.orbGeometry,
              lastOrbColor: initial.orbColor,
              lastRingGeo: initial.ringGeometry,
              lastRingColor: initial.ringColor,
              lastIsDark: isDarkRef.current,
              lastShowGrid: initial.showGrid,
              lastShowAxis: initial.showAxis,
              lastLightColor: initial.lightColor,
              lastLightIntensity: initial.lightIntensity,
            };
            runtimeRef.current = handle;

            renderer.start(redGPUContext, () => {
              const s = stateRef.current;
              const dark = isDarkRef.current;

              if (handle.lastIsDark !== dark) {
                handle.lastIsDark = dark;
                redGPUContext.backgroundColor?.setColorByHEX?.(
                  dark ? '#0d1118' : '#f1f5f9'
                );
              }

              if (handle.lastShowGrid !== s.showGrid) {
                handle.lastShowGrid = s.showGrid;
                view.grid = s.showGrid;
              }

              if (handle.lastShowAxis !== s.showAxis) {
                handle.lastShowAxis = s.showAxis;
                view.axis = s.showAxis;
              }

              if (handle.lastOrbGeo !== s.orbGeometry) {
                handle.lastOrbGeo = s.orbGeometry;
                orbMesh.geometry = getOrCreateGeometry(
                  RedGPU,
                  redGPUContext,
                  geoCache,
                  `orb:${s.orbGeometry}`
                );
              }

              if (handle.lastOrbColor !== s.orbColor) {
                handle.lastOrbColor = s.orbColor;
                orbMaterial.color?.setColorByHEX?.(s.orbColor);
              }

              if (handle.lastRingGeo !== s.ringGeometry) {
                handle.lastRingGeo = s.ringGeometry;
                const nextRingGeo = getOrCreateGeometry(
                  RedGPU,
                  redGPUContext,
                  geoCache,
                  `ring:${s.ringGeometry}`
                );
                ringA.geometry = nextRingGeo;
                ringB.geometry = nextRingGeo;
              }

              if (handle.lastRingColor !== s.ringColor) {
                handle.lastRingColor = s.ringColor;
                ringMaterial.color?.setColorByHEX?.(s.ringColor);
              }

              if (handle.lastLightColor !== s.lightColor) {
                handle.lastLightColor = s.lightColor;
                dirLight.color?.setColorByHEX?.(s.lightColor);
              }

              if (handle.lastLightIntensity !== s.lightIntensity) {
                handle.lastLightIntensity = s.lightIntensity;
                dirLight.intensity = s.lightIntensity;
              }

              orbMesh.scaleX = s.orbScale;
              orbMesh.scaleY = s.orbScale;
              orbMesh.scaleZ = s.orbScale;

              ringA.scaleX = s.ringScale;
              ringA.scaleY = s.ringScale;
              ringA.scaleZ = s.ringScale;
              ringB.scaleX = s.ringScale;
              ringB.scaleY = s.ringScale;
              ringB.scaleZ = s.ringScale;

              const step = 0.55 * s.speed;
              if (step > 0) {
                orbMesh.rotationY += step * 0.7;
                ringA.rotationY += step;
                ringB.rotationY -= step * 0.8;
              }
            });

            setStatus('ready');
          },
          (failReason: unknown) => {
            if (disposed) return;
            setErrorText(
              typeof failReason === 'string'
                ? failReason
                : 'WebGPU initialization failed.'
            );
            setStatus('error');
          }
        );
      } catch (err) {
        if (disposed) return;
        setErrorText(
          err instanceof Error ? err.message : 'Failed to load RedGPU engine.'
        );
        setStatus('error');
      }
    };

    void initEngine();

    return () => {
      disposed = true;
      const handle = runtimeRef.current;
      runtimeRef.current = null;
      if (handle) {
        handle.geoCache.clear();
        try {
          handle.renderer?.stop?.();
        } catch {}
        try {
          handle.context?.destroy?.();
        } catch {}
      }
    };
  }, []);

  useEffect(() => {
    const handle = runtimeRef.current;
    const host = hostRef.current;
    if (!handle || !host) return;
    const rect = host.getBoundingClientRect();
    const nextW = Math.max(1, Math.round(rect.width));
    const nextH = Math.max(1, Math.round(rect.height));
    handle.context?.setSize?.(nextW, nextH);
  }, [width, height]);

  return (
    <div
      ref={hostRef}
      style={{
        flex: 1,
        minHeight: 0,
        borderRadius: 10,
        border: '1px solid var(--rd-border)',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: isDark ? '#0d1118' : '#f1f5f9',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />

      {status === 'loading' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            fontSize: 12.5,
            fontFamily: 'var(--rd-font-mono)',
            color: 'var(--rd-text-muted)',
            pointerEvents: 'none',
          }}
        >
          {lang === 'ko' ? 'RedGPU WebGPU 초기화 중…' : 'Initializing RedGPU WebGPU…'}
        </div>
      )}

      {status === 'error' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            padding: 16,
            textAlign: 'center',
            fontSize: 12.5,
            color: 'var(--rd-text-muted)',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, color: 'var(--rd-text-main)', marginBottom: 4 }}>
              {lang === 'ko' ? 'WebGPU를 사용할 수 없는 브라우저입니다' : 'WebGPU Unavailable'}
            </div>
            <div style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 11.5, opacity: 0.8 }}>
              {errorText}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
