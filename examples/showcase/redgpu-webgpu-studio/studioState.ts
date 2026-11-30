// [EN] Reactive 3D scene store shared between the RedGPU viewport, TopBar, StatusBar, and Inspector panels.
// [KO] RedGPU 뷰포트, 상단바, 상태바, 인스펙터 패널이 공유하는 반응형 3D 씬 상태 스토어입니다.

import { useSyncExternalStore } from 'react';

export interface RedGPUStudioState {
  // [EN] TorusKnot Geometry properties
  // [KO] TorusKnot 지오메트리 속성
  knotRadius: number;
  knotTube: number;
  knotTubularSegments: number;
  knotRadialSegments: number;
  knotP: number;
  knotQ: number;
  // [EN] PhongMaterial properties
  // [KO] PhongMaterial 재질 속성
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
  lightLux: number;
  lightIntensityMultiplier: number;
  // [EN] View3D helper flags & Zero-Unmount telemetry
  // [KO] View3D 헬퍼 플래그 및 Zero-Unmount 텔레메트리
  showGrid: boolean;
  showAxis: boolean;
  mountCount: number;
  unmountCount: number;
  gpuAlive: boolean;
}

const INITIAL_STATE: RedGPUStudioState = {
  knotRadius: 1.6,
  knotTube: 0.52,
  knotTubularSegments: 140,
  knotRadialSegments: 48,
  knotP: 2,
  knotQ: 3,
  primaryColor: '#6366f1',
  emissiveColor: '#4f46e5',
  emissiveStrength: 0.15,
  metallic: 0.15,
  roughness: 0.2,
  opacity: 1.0,
  lightColor: '#ffffff',
  lightAzimuth: -55,
  lightElevation: 30,
  lightLux: 100000,
  lightIntensityMultiplier: 1.0,
  showGrid: true,
  showAxis: false,
  mountCount: 0,
  unmountCount: 0,
  gpuAlive: false,
};

let state: RedGPUStudioState = { ...INITIAL_STATE };
const listeners = new Set<() => void>();
let statusFrameEl: HTMLElement | null = null;
let statusFpsEl: HTMLElement | null = null;

export function getStudioState(): RedGPUStudioState {
  return state;
}

export function subscribeStudioState(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useStudioState(): RedGPUStudioState {
  return useSyncExternalStore(
    subscribeStudioState,
    getStudioState,
    getStudioState
  );
}

export function updateStudioState(patch: Partial<RedGPUStudioState>): void {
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
