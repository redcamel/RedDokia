import { useEffect, useRef } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../threejsStudio.css';
import {
  getStudioState,
  subscribeStudioState,
  updateLiveFrameMetrics,
  updateStudioState,
} from '../studioState';

// [EN] Official Three.js v0.174.0 ESM bundles and post-processing addons via esm.sh.
// [KO] esm.sh에서 제공되는 공식 Three.js v0.174.0 ESM 번들 및 후처리(Post-Processing) 애드온 경로입니다.
const THREE_ESM_URL = 'https://esm.sh/three@0.174.0';
const ORBIT_CONTROLS_URL =
  'https://esm.sh/three@0.174.0/examples/jsm/controls/OrbitControls.js';
const EFFECT_COMPOSER_URL =
  'https://esm.sh/three@0.174.0/examples/jsm/postprocessing/EffectComposer.js';
const RENDER_PASS_URL =
  'https://esm.sh/three@0.174.0/examples/jsm/postprocessing/RenderPass.js';
const UNREAL_BLOOM_PASS_URL =
  'https://esm.sh/three@0.174.0/examples/jsm/postprocessing/UnrealBloomPass.js';
const OUTPUT_PASS_URL =
  'https://esm.sh/three@0.174.0/examples/jsm/postprocessing/OutputPass.js';

function getKnotKey(s: ReturnType<typeof getStudioState>): string {
  return `${s.knotRadius}|${s.knotTube}|${s.knotTubularSegments}|${s.knotRadialSegments}|${s.knotP}|${s.knotQ}`;
}

function setDirectionalLightSpherical(
  light: any,
  azimuthDeg: number,
  elevationDeg: number,
  radius = 8
): void {
  const az = (azimuthDeg * Math.PI) / 180;
  const el = (elevationDeg * Math.PI) / 180;
  const cosEl = Math.cos(el);
  light.position.set(
    radius * cosEl * Math.cos(az),
    radius * Math.sin(el),
    radius * cosEl * Math.sin(az)
  );
}

/**
 * [EN] Three.js WebGL2 3D Viewport panel — initializes Three.js once and preserves its WebGL2 context, GPU buffers, UnrealBloomPass, and render loop across Grid, Floating, and OS Pop-out windows.
 * [KO] Three.js WebGL2 3D 뷰포트 패널 — Three.js를 단 1회 초기화하고 그리드·플로팅·OS 팝아웃 전환 시에도 WebGL2 컨텍스트와 GPU 버퍼, UnrealBloomPass, 렌더 루프를 그대로 유지합니다.
 */
export default function ThreeJSViewportPanel({
  width,
  height,
  isFloating,
  isPopout,
}: RedDokiaViewRenderProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const resizeHandlerRef = useRef<(() => void) | null>(null);
  const mountedRef = useRef(false);

  // [EN] Resize the existing Three.js WebGLRenderer & EffectComposer whenever panel dimensions or host surface change.
  // [KO] 패널 크기나 호스트 서피스(그리드/플로팅/팝아웃)가 변경될 때 기존 Three.js 렌더러와 컴포저 크기만 갱신합니다.
  useEffect(() => {
    resizeHandlerRef.current?.();
  }, [width, height, isFloating, isPopout]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || mountedRef.current) return;
    mountedRef.current = true;

    updateStudioState({ mountCount: getStudioState().mountCount + 1 });

    let disposed = false;
    let rafId = 0;
    let knotKey = getKnotKey(getStudioState());
    let unsubStore: (() => void) | null = null;
    let cleanupThree: (() => void) | null = null;

    // [EN] Load Three.js + OrbitControls + UnrealBloomPass and initialize WebGLRenderer on the persistent <canvas>.
    // [KO] 영구 보존되는 <canvas>에 Three.js + OrbitControls + UnrealBloomPass를 로드하고 WebGLRenderer를 초기화합니다.
    void Promise.all([
      import(/* @vite-ignore */ THREE_ESM_URL),
      import(/* @vite-ignore */ ORBIT_CONTROLS_URL),
      import(/* @vite-ignore */ EFFECT_COMPOSER_URL),
      import(/* @vite-ignore */ RENDER_PASS_URL),
      import(/* @vite-ignore */ UNREAL_BLOOM_PASS_URL),
      import(/* @vite-ignore */ OUTPUT_PASS_URL),
    ]).then(
      ([
        THREE,
        { OrbitControls },
        { EffectComposer },
        { RenderPass },
        { UnrealBloomPass },
        { OutputPass },
      ]: any[]) => {
        if (disposed) return;

        const st = getStudioState();
        const initW = Math.max(1, wrap.clientWidth || 640);
        const initH = Math.max(1, wrap.clientHeight || 420);

        // [EN] 1. WebGLRenderer, Scene, PerspectiveCamera, and OrbitControls
        // [KO] 1. WebGLRenderer, Scene, PerspectiveCamera, OrbitControls 생성
        const renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(initW, initH, false);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.1;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#070a12');

        const camera = new THREE.PerspectiveCamera(45, initW / initH, 0.1, 200);
        camera.position.set(5.4, 3.8, 7.2);

        const controls = new OrbitControls(camera, canvas);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.target.set(0, 0, 0);
        controls.update();

        // [EN] 2. Stage Helpers (GridHelper & AxesHelper) controlled from TopBar
        // [KO] 2. 상단바(TopBar)에서 토글하는 바닥 그리드(GridHelper)와 XYZ 축 기즈모(AxesHelper)
        const gridHelper = new THREE.GridHelper(16, 16, '#4f46e5', '#1e293b');
        gridHelper.position.y = -2.4;
        gridHelper.visible = st.showGrid;
        scene.add(gridHelper);

        const axesHelper = new THREE.AxesHelper(3.5);
        axesHelper.visible = st.showAxis;
        scene.add(axesHelper);

        // [EN] 3. DirectionalLight (spherical azimuth/elevation) & AmbientLight
        // [KO] 3. 구면 좌표(azimuth, elevation) 기반 DirectionalLight 및 AmbientLight 추가
        const ambientLight = new THREE.AmbientLight(
          '#cbd5e1',
          st.ambientIntensity
        );
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(
          st.lightColor,
          st.lightIntensity
        );
        setDirectionalLightSpherical(
          dirLight,
          st.lightAzimuth,
          st.lightElevation
        );
        scene.add(dirLight);

        // [EN] 4. TorusKnotGeometry & MeshStandardMaterial Mesh
        // [KO] 4. TorusKnotGeometry 지오메트리 및 MeshStandardMaterial 메시 생성
        const material = new THREE.MeshStandardMaterial({
          color: st.primaryColor,
          emissive: st.emissiveColor,
          emissiveIntensity: st.emissiveStrength,
          metalness: st.metallic,
          roughness: st.roughness,
          opacity: st.opacity,
          transparent: st.opacity < 0.99,
        });

        const createKnot = (s: typeof st) =>
          new THREE.TorusKnotGeometry(
            s.knotRadius,
            s.knotTube,
            s.knotTubularSegments,
            s.knotRadialSegments,
            s.knotP,
            s.knotQ
          );

        const mesh = new THREE.Mesh(createKnot(st), material);
        scene.add(mesh);

        // [EN] 5. Built-in HDR Bloom pipeline (EffectComposer + RenderPass + UnrealBloomPass + OutputPass)
        // [KO] 5. HDR 블룸 후처리 파이프라인 (EffectComposer + RenderPass + UnrealBloomPass + OutputPass) 기본 활성화
        const composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        const bloomPass = new UnrealBloomPass(
          new THREE.Vector2(initW, initH),
          0.45,
          0.35,
          0.2
        );
        composer.addPass(bloomPass);
        composer.addPass(new OutputPass());

        const syncSize = () => {
          const w = Math.max(1, wrap.clientWidth);
          const h = Math.max(1, wrap.clientHeight);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
          composer.setSize(w, h);
        };
        resizeHandlerRef.current = syncSize;

        updateStudioState({ gpuAlive: true });

        // [EN] 6. Apply Inspector slider updates directly to live Three.js GPU objects
        // [KO] 6. 인스펙터 슬라이더 변경 사항을 살아있는 Three.js GPU 객체에 실시간 반영
        unsubStore = subscribeStudioState(() => {
          const next = getStudioState();
          gridHelper.visible = next.showGrid;
          axesHelper.visible = next.showAxis;

          material.color.set(next.primaryColor);
          material.emissive.set(next.emissiveColor);
          material.emissiveIntensity = next.emissiveStrength;
          material.metalness = next.metallic;
          material.roughness = next.roughness;
          material.opacity = next.opacity;
          material.transparent = next.opacity < 0.99;

          dirLight.color.set(next.lightColor);
          dirLight.intensity = next.lightIntensity;
          setDirectionalLightSpherical(
            dirLight,
            next.lightAzimuth,
            next.lightElevation
          );
          ambientLight.intensity = next.ambientIntensity;

          const nextKey = getKnotKey(next);
          if (knotKey !== nextKey) {
            knotKey = nextKey;
            mesh.geometry.dispose();
            mesh.geometry = createKnot(next);
          }
        });

        // [EN] 7. Start continuous WebGL2 render loop (uses the canvas's active window animation frame)
        // [KO] 7. 연속 WebGL2 렌더 루프 시작 (팝아웃 시에도 캔버스가 속한 활성 window의 프레임을 유지)
        let frameCount = 0;
        let framesSinceFps = 0;
        let lastFpsTime = performance.now();

        const tick = (time: number) => {
          if (disposed) return;
          const activeWin = canvas.ownerDocument.defaultView || window;
          rafId = activeWin.requestAnimationFrame(tick);

          frameCount += 1;
          framesSinceFps += 1;

          mesh.rotation.x += 0.0075;
          mesh.rotation.y += 0.014;

          controls.update();
          composer.render();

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
        };
        rafId = window.requestAnimationFrame(tick);

        cleanupThree = () => {
          const activeWin = canvas.ownerDocument.defaultView || window;
          activeWin.cancelAnimationFrame(rafId);
          window.cancelAnimationFrame(rafId);
          controls.dispose();
          mesh.geometry.dispose();
          material.dispose();
          composer.dispose?.();
          renderer.dispose();
        };
      }
    );

    const resizeObs = new ResizeObserver(() => {
      resizeHandlerRef.current?.();
    });
    resizeObs.observe(wrap);

    return () => {
      queueMicrotask(() => {
        if (canvas.isConnected) return;
        disposed = true;
        mountedRef.current = false;
        resizeHandlerRef.current = null;
        unsubStore?.();
        resizeObs.disconnect();
        cleanupThree?.();
        updateStudioState({
          unmountCount: getStudioState().unmountCount + 1,
        });
      });
    };
  }, []);

  return (
    <div className="tj-viewport-root">
      <div ref={wrapRef} className="tj-viewport-canvas-wrap">
        <canvas
          ref={canvasRef}
          data-testid="threejs-webgl-canvas"
          className="tj-viewport-canvas"
        />
        <div className="tj-viewport-hint">
          <strong>Drag</strong>: Orbit · <strong>Wheel</strong>: Zoom ·{' '}
          <span className="tj-viewport-hint-sub">Three.js</span>
        </div>
      </div>
    </div>
  );
}
