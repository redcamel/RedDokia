/**
 * [EN] Lightweight shared transform state read directly by the 60fps canvas loop (zero per-frame allocations) and updated by the inspector panel.
 * [KO] 60fps 캔버스 루프에서 힙 할당 없이 직접 읽고 인스펙터 패널에서 실시간 갱신하는 경량 공유 트랜스폼 상태입니다.
 */
export interface RectTransformState {
  color: string;
  rectWidth: number;
  rectHeight: number;
  offsetX: number;
  offsetY: number;
}

export const INITIAL_TRANSFORM_STATE: RectTransformState = {
  color: '#3b82f6',
  rectWidth: 140,
  rectHeight: 140,
  offsetX: 0,
  offsetY: 0,
};

type Listener = () => void;

const listeners = new Set<Listener>();

export const sceneTransformState: RectTransformState = {
  ...INITIAL_TRANSFORM_STATE,
};

export function patchSceneTransform(patch: Partial<RectTransformState>): void {
  Object.assign(sceneTransformState, patch);
  listeners.forEach((listener) => listener());
}

export function resetSceneTransform(): void {
  Object.assign(sceneTransformState, INITIAL_TRANSFORM_STATE);
  listeners.forEach((listener) => listener());
}

export function subscribeSceneTransform(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
