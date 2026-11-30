// [EN] Reactive 3D scene store shared between the Three.js viewport, TopBar, StatusBar, and Inspector panels.
// [KO] Three.js 뷰포트, 상단바, 상태바, 인스펙터 패널이 공유하는 반응형 3D 씬 상태 스토어입니다.

import { useSyncExternalStore } from 'react';

export interface ThreeJSStudioState {
  // [EN] TorusKnotGeometry parameters
  // [KO] TorusKnotGeometry 지오메트리 속성
  knotRadius: number;
  knotTube: number;
  knotTubularSegments: number;
  knotRadialSegments: number;
  knotP: number;
  knotQ: number;
  // [EN] MeshStandardMaterial properties
  // [KO] MeshStandardMaterial 재질 속성
  primaryColor: string;
  emissiveColor: string;
  emissiveStrength: number;
  metallic: number;
  roughness: number;
  opacity: number;
  // [EN] DirectionalLight properties
  // [KO] DirectionalLight 조명 속성
  lightColor: string;
  lightAzimuth: number;
  lightElevation: number;
  lightIntensity: number;
  ambientIntensity: number;
  // [EN] Stage helper flags & Zero-Unmount telemetry
  // [KO] 스테이지 헬퍼 플래그 및 Zero-Unmount 텔레메트리
  showGrid: boolean;
  showAxis: boolean;
  mountCount: number;
  unmountCount: number;
  gpuAlive: boolean;
}

const INITIAL_STATE: ThreeJSStudioState = {
  knotRadius: 1.6,
  knotTube: 0.52,
  knotTubularSegments: 140,
  knotRadialSegments: 48,
  knotP: 2,
  knotQ: 3,
  primaryColor: '#6366f1',
  emissiveColor: '#4f46e5',
  emissiveStrength: 0.35,
  metallic: 0.2,
  roughness: 0.22,
  opacity: 1.0,
  lightColor: '#ffffff',
  lightAzimuth: -55,
  lightElevation: 35,
  lightIntensity: 3.2,
  ambientIntensity: 0.65,
  showGrid: true,
  showAxis: false,
  mountCount: 0,
  unmountCount: 0,
  gpuAlive: false,
};

let state: ThreeJSStudioState = { ...INITIAL_STATE };
const listeners = new Set<() => void>();
let statusFrameEl: HTMLElement | null = null;
let statusFpsEl: HTMLElement | null = null;

export function getStudioState(): ThreeJSStudioState {
  return state;
}

export function subscribeStudioState(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useStudioState(): ThreeJSStudioState {
  return useSyncExternalStore(
    subscribeStudioState,
    getStudioState,
    getStudioState
  );
}

export function updateStudioState(patch: Partial<ThreeJSStudioState>): void {
  state = { ...state, ...patch };
  for (const listener of listeners) {
    listener();
  }
}

export function bindStatusBarFrameElements(
  frameEl: HTMLElement | null,
  fpsEl: HTMLElement | null
): void {
  statusFrameEl = frameEl;
  statusFpsEl = fpsEl;
}

export function updateLiveFrameMetrics(
  frameNum: number,
  fpsText?: string
): void {
  if (statusFrameEl) {
    statusFrameEl.textContent = `#${frameNum.toLocaleString()}`;
  }
  if (fpsText && statusFpsEl) {
    statusFpsEl.textContent = fpsText;
  }
}
