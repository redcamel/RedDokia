var e=`/**
 * [EN] Lightweight shared transform document state with \`localStorage\` save/restore, \`.json\` file import/export, dirty tracking, and Undo/Redo history.
 * [KO] \`localStorage\` 저장·복원, \`.json\` 파일 입출력, 수정(dirty) 상태 추적, Undo/Redo 히스토리를 지원하는 경량 공유 트랜스폼 문서 상태입니다.
 */
export interface SceneTransformData {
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

export interface SceneHistoryEntry {
  id: number;
  label: string;
  time: string;
  snapshot: SceneTransformData;
}

export interface SceneHistoryState {
  entries: SceneHistoryEntry[];
  index: number;
}

const STORAGE_KEY = 'reddokia:showcase:canvas-transform-studio:save-v1';
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const MAX_HISTORY_ENTRIES = 40;

export const INITIAL_TRANSFORM_STATE: SceneTransformData = {
  color: '#3b82f6',
  width: 140,
  height: 140,
  x: 0,
  y: 0,
  rotationDeg: 0,
};

function formatNow(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function clampInt(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function normalizeSceneData(raw: unknown): SceneTransformData | null {
  if (!raw || typeof raw !== 'object') return null;
  const record = raw as Record<string, unknown>;
  const color = typeof record.color === 'string' ? record.color.trim() : '';
  if (!HEX_COLOR_RE.test(color)) return null;

  const width = Number(record.width);
  const height = Number(record.height);
  const x = Number(record.x);
  const y = Number(record.y);
  const rotationDeg = Number(record.rotationDeg);

  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    !Number.isFinite(rotationDeg)
  ) {
    return null;
  }

  return {
    color: color.toLowerCase(),
    width: clampInt(width, 40, 320),
    height: clampInt(height, 40, 320),
    x: clampInt(x, -240, 240),
    y: clampInt(y, -180, 180),
    rotationDeg: ((Math.round(rotationDeg) % 360) + 360) % 360,
  };
}

function readSavedFromStorage(): { data: SceneTransformData; savedAt: string | null } | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { data?: unknown; savedAt?: unknown };
    const data = normalizeSceneData(parsed?.data ?? parsed);
    if (!data) return null;
    return {
      data,
      savedAt: typeof parsed?.savedAt === 'string' ? parsed.savedAt : null,
    };
  } catch {
    return null;
  }
}

function isSameScene(a: SceneTransformData, b: SceneTransformData): boolean {
  return (
    a.color === b.color &&
    a.width === b.width &&
    a.height === b.height &&
    a.x === b.x &&
    a.y === b.y &&
    a.rotationDeg === b.rotationDeg
  );
}

type Listener = () => void;
const listeners = new Set<Listener>();
const initialSaved = typeof window !== 'undefined' ? readSavedFromStorage() : null;

const savedBaseline: SceneTransformData = {
  ...(initialSaved ? initialSaved.data : INITIAL_TRANSFORM_STATE),
};

export const sceneTransformState: SceneTransformData = { ...savedBaseline };

export const scenePersistenceMeta: ScenePersistenceMeta = {
  hasSavedData: Boolean(initialSaved),
  isDirty: false,
  lastSavedAt: initialSaved?.savedAt ?? null,
};

let nextHistoryId = 1;
let lastCommitAt = 0;

export const sceneHistoryState: SceneHistoryState = {
  entries: [
    {
      id: nextHistoryId++,
      label: initialSaved ? 'Loaded Saved' : 'Initial',
      time: formatNow(),
      snapshot: { ...savedBaseline },
    },
  ],
  index: 0,
};

function notifyListeners(): void {
  scenePersistenceMeta.isDirty = !isSameScene(sceneTransformState, savedBaseline);
  listeners.forEach((listener) => listener());
}

export function commitSceneHistory(label: string, coalescePrefix?: string): void {
  const current = sceneHistoryState.entries[sceneHistoryState.index];
  if (current && isSameScene(current.snapshot, sceneTransformState)) return;

  const now = Date.now();
  const nextEntries = sceneHistoryState.entries.slice(0, sceneHistoryState.index + 1);
  const lastEntry = nextEntries[nextEntries.length - 1];

  if (
    coalescePrefix &&
    lastEntry &&
    lastEntry.label.startsWith(coalescePrefix) &&
    now - lastCommitAt < 500
  ) {
    lastEntry.label = label;
    lastEntry.time = formatNow();
    lastEntry.snapshot = { ...sceneTransformState };
  } else {
    nextEntries.push({
      id: nextHistoryId++,
      label,
      time: formatNow(),
      snapshot: { ...sceneTransformState },
    });
    if (nextEntries.length > MAX_HISTORY_ENTRIES) {
      nextEntries.shift();
    }
  }

  lastCommitAt = now;
  sceneHistoryState.entries = nextEntries;
  sceneHistoryState.index = nextEntries.length - 1;
  notifyListeners();
}

export function jumpToSceneHistory(targetIndex: number): void {
  const entry = sceneHistoryState.entries[targetIndex];
  if (!entry) return;
  Object.assign(sceneTransformState, entry.snapshot);
  sceneHistoryState.index = targetIndex;
  notifyListeners();
}

export function undoScene(): void {
  if (sceneHistoryState.index > 0) {
    jumpToSceneHistory(sceneHistoryState.index - 1);
  }
}

export function redoScene(): void {
  if (sceneHistoryState.index < sceneHistoryState.entries.length - 1) {
    jumpToSceneHistory(sceneHistoryState.index + 1);
  }
}

export function formatSceneJson(): string {
  return JSON.stringify(
    { ...sceneTransformState, color: sceneTransformState.color.toUpperCase() },
    null,
    2
  );
}

export function patchSceneTransform(patch: Partial<SceneTransformData>): void {
  Object.assign(sceneTransformState, patch);
  notifyListeners();
}

export function resetSceneTransform(): void {
  Object.assign(sceneTransformState, INITIAL_TRANSFORM_STATE);
  commitSceneHistory('Reset Transform');
}

export function saveSceneData(): boolean {
  try {
    const savedAt = formatNow();
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ data: sceneTransformState, savedAt })
    );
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
  Object.assign(sceneTransformState, loaded.data);
  Object.assign(savedBaseline, loaded.data);
  scenePersistenceMeta.hasSavedData = true;
  scenePersistenceMeta.lastSavedAt = loaded.savedAt;
  notifyListeners();
  commitSceneHistory('Restore Saved');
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
  try {
    const data = normalizeSceneData(JSON.parse(rawText));
    if (!data) {
      return {
        ok: false,
        error: 'Invalid JSON. Expected color (#RRGGBB), width, height, x, y, rotationDeg.',
      };
    }
    Object.assign(sceneTransformState, data);
    Object.assign(savedBaseline, data);
    notifyListeners();
    commitSceneHistory('Import JSON');
    return { ok: true };
  } catch {
    return { ok: false, error: 'Failed to parse JSON file.' };
  }
}

export function openImportSceneJsonDialog(): void {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      importSceneJsonText(String(reader.result ?? ''));
    };
    reader.readAsText(file);
  };
  input.click();
}

export function subscribeSceneTransform(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
`;export{e as default};