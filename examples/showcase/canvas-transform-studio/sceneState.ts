/**
 * [EN] Lightweight shared transform document state with `localStorage` save/load, `.json` file import/export, and dirty tracking.
 * [KO] `localStorage` 저장·불러오기, `.json` 파일 입출력, 수정(dirty) 상태 추적을 지원하는 경량 공유 트랜스폼 문서 상태입니다.
 */
export interface RectTransformState {
  color: string;
  rectWidth: number;
  rectHeight: number;
  offsetX: number;
  offsetY: number;
  rotationDeg: number;
}

export interface SerializedSceneDocument {
  color: string;
  width: number;
  height: number;
  x: number;
  y: number;
  rotationDeg: number;
}

export interface ScenePersistenceMeta {
  hasSavedData: boolean;
  isDirty: boolean;
  lastSavedAt: string | null;
}

const STORAGE_KEY = 'reddokia:showcase:canvas-transform-studio:save-v1';
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export const INITIAL_TRANSFORM_STATE: RectTransformState = {
  color: '#3b82f6',
  rectWidth: 140,
  rectHeight: 140,
  offsetX: 0,
  offsetY: 0,
  rotationDeg: 0,
};

function clampInt(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function toSerializedDocument(state: RectTransformState): SerializedSceneDocument {
  return {
    color: state.color.toUpperCase(),
    width: state.rectWidth,
    height: state.rectHeight,
    x: state.offsetX,
    y: state.offsetY,
    rotationDeg: state.rotationDeg,
  };
}

export function parseSceneJson(rawText: string): RectTransformState | null {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return null;

    const colorRaw = typeof parsed.color === 'string' ? parsed.color.trim() : '';
    if (!HEX_COLOR_RE.test(colorRaw)) return null;

    const widthRaw = Number(parsed.width ?? parsed.rectWidth);
    const heightRaw = Number(parsed.height ?? parsed.rectHeight);
    const xRaw = Number(parsed.x ?? parsed.offsetX);
    const yRaw = Number(parsed.y ?? parsed.offsetY);
    const rotRaw = Number(parsed.rotationDeg);

    if (
      !Number.isFinite(widthRaw) ||
      !Number.isFinite(heightRaw) ||
      !Number.isFinite(xRaw) ||
      !Number.isFinite(yRaw) ||
      !Number.isFinite(rotRaw)
    ) {
      return null;
    }

    return {
      color: colorRaw.toLowerCase(),
      rectWidth: clampInt(widthRaw, 40, 320),
      rectHeight: clampInt(heightRaw, 40, 320),
      offsetX: clampInt(xRaw, -240, 240),
      offsetY: clampInt(yRaw, -180, 180),
      rotationDeg: ((Math.round(rotRaw) % 360) + 360) % 360,
    };
  } catch {
    return null;
  }
}

function readSavedFromStorage(): { state: RectTransformState; savedAt: string | null } | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const envelope = JSON.parse(raw) as {
      data?: unknown;
      savedAt?: unknown;
    };
    const state = parseSceneJson(JSON.stringify(envelope?.data ?? envelope));
    if (!state) return null;
    return {
      state,
      savedAt: typeof envelope?.savedAt === 'string' ? envelope.savedAt : null,
    };
  } catch {
    return null;
  }
}

function statesEqual(a: RectTransformState, b: RectTransformState): boolean {
  return (
    a.color.toLowerCase() === b.color.toLowerCase() &&
    a.rectWidth === b.rectWidth &&
    a.rectHeight === b.rectHeight &&
    a.offsetX === b.offsetX &&
    a.offsetY === b.offsetY &&
    a.rotationDeg === b.rotationDeg
  );
}

type Listener = () => void;

const listeners = new Set<Listener>();

const initialSaved = typeof window !== 'undefined' ? readSavedFromStorage() : null;

const savedBaseline: RectTransformState = {
  ...(initialSaved ? initialSaved.state : INITIAL_TRANSFORM_STATE),
};

export const sceneTransformState: RectTransformState = {
  ...savedBaseline,
};

export const scenePersistenceMeta: ScenePersistenceMeta = {
  hasSavedData: Boolean(initialSaved),
  isDirty: false,
  lastSavedAt: initialSaved?.savedAt ?? null,
};

function notifyListeners(): void {
  scenePersistenceMeta.isDirty = !statesEqual(sceneTransformState, savedBaseline);
  listeners.forEach((listener) => listener());
}

export function formatSceneJson(): string {
  return JSON.stringify(toSerializedDocument(sceneTransformState), null, 2);
}

export function patchSceneTransform(patch: Partial<RectTransformState>): void {
  Object.assign(sceneTransformState, patch);
  notifyListeners();
}

export function resetSceneTransform(): void {
  Object.assign(sceneTransformState, INITIAL_TRANSFORM_STATE);
  notifyListeners();
}

export function saveSceneData(): boolean {
  try {
    const savedAt = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const payload = {
      data: toSerializedDocument(sceneTransformState),
      savedAt,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    Object.assign(savedBaseline, sceneTransformState);
    scenePersistenceMeta.hasSavedData = true;
    scenePersistenceMeta.lastSavedAt = savedAt;
    notifyListeners();
    return true;
  } catch {
    return false;
  }
}

export function loadSceneData(): boolean {
  const loaded = readSavedFromStorage();
  if (!loaded) return false;
  Object.assign(sceneTransformState, loaded.state);
  Object.assign(savedBaseline, loaded.state);
  scenePersistenceMeta.hasSavedData = true;
  scenePersistenceMeta.lastSavedAt = loaded.savedAt;
  notifyListeners();
  return true;
}

export function exportSceneJsonFile(): void {
  const blob = new Blob([formatSceneJson()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'canvas-transform-save.json';
  link.click();
  URL.revokeObjectURL(url);
}

export function importSceneJsonText(
  rawText: string
): { ok: true } | { ok: false; error: string } {
  const parsed = parseSceneJson(rawText);
  if (!parsed) {
    return {
      ok: false,
      error: 'Invalid JSON format. Expected color (#RRGGBB), width, height, x, y, rotationDeg.',
    };
  }
  Object.assign(sceneTransformState, parsed);
  Object.assign(savedBaseline, parsed);
  notifyListeners();
  return { ok: true };
}

export function subscribeSceneTransform(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
