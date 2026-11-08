import type { RedDokiaFloatingGroup, RedDokiaLayoutState } from '../types';
import { cloneLayoutTree } from './treeOps';

const DEFAULT_MAX_HISTORY = 30;

function cloneFloatingGroups(
  list: RedDokiaFloatingGroup[] | undefined
): RedDokiaFloatingGroup[] | undefined {
  if (!list || list.length === 0) return undefined;
  return list.map(fg => ({
    ...fg,
    views: fg.views.slice()
  }));
}

/**
 * 레이아웃 상태를 불변 스냅샷으로 복제합니다.
 */
export function cloneLayoutStateSnapshot(
  state: RedDokiaLayoutState
): RedDokiaLayoutState {
  return {
    ...state,
    edgeBars: { ...state.edgeBars },
    edgeDrawerSlots: state.edgeDrawerSlots
      ? { ...state.edgeDrawerSlots }
      : undefined,
    rootGrid: cloneLayoutTree(state.rootGrid),
    floatingGroups: cloneFloatingGroups(state.floatingGroups),
    runtimeViews: state.runtimeViews ? { ...state.runtimeViews } : undefined
  };
}

/**
 * 두 레이아웃 상태의 구조적 변경 여부(단순 탭 포커스/테마 변경이 아닌 분할, 도킹, 닫기, 접기, 플로팅 등)를 비교합니다.
 */
export function isStructuralLayoutChange(
  prev: RedDokiaLayoutState,
  next: RedDokiaLayoutState
): boolean {
  if (prev === next) return false;
  if (prev.maximizedGroupId !== next.maximizedGroupId) return true;
  if (
    prev.edgeBars.left !== next.edgeBars.left ||
    prev.edgeBars.right !== next.edgeBars.right ||
    prev.edgeBars.bottom !== next.edgeBars.bottom
  ) {
    return true;
  }
  if (
    JSON.stringify(prev.edgeDrawerSlots || {}) !==
    JSON.stringify(next.edgeDrawerSlots || {})
  ) {
    return true;
  }

  const prevFloats = prev.floatingGroups || [];
  const nextFloats = next.floatingGroups || [];
  if (prevFloats.length !== nextFloats.length) return true;
  for (let i = 0; i < prevFloats.length; i++) {
    const pf = prevFloats[i];
    const nf = nextFloats[i];
    if (
      pf.id !== nf.id ||
      pf.top !== nf.top ||
      pf.left !== nf.left ||
      pf.width !== nf.width ||
      pf.height !== nf.height ||
      pf.views.length !== nf.views.length
    ) {
      return true;
    }
    for (let j = 0; j < pf.views.length; j++) {
      if (pf.views[j] !== nf.views[j]) return true;
    }
  }

  return JSON.stringify(prev.rootGrid) !== JSON.stringify(next.rootGrid);
}

/**
 * SPEC 29: Layout Time-Machine (레이아웃 Undo / Redo 히스토리 매니저)
 * - 최대 30개의 불변 레이아웃 스냅샷을 유지하며 Alt+Z / Alt+Shift+Z 즉시 복원을 지원합니다.
 */
export class LayoutHistoryManager {
  private past: RedDokiaLayoutState[] = [];
  private future: RedDokiaLayoutState[] = [];
  private readonly maxEntries: number;

  constructor(maxEntries: number = DEFAULT_MAX_HISTORY) {
    this.maxEntries = Math.max(1, maxEntries);
  }

  public push(prevState: RedDokiaLayoutState): void {
    const snapshot = cloneLayoutStateSnapshot(prevState);
    this.past.push(snapshot);
    if (this.past.length > this.maxEntries) {
      this.past.shift();
    }
    this.future.length = 0;
  }

  public undo(currentState: RedDokiaLayoutState): RedDokiaLayoutState | null {
    if (this.past.length === 0) return null;
    const previous = this.past.pop()!;
    this.future.push(cloneLayoutStateSnapshot(currentState));
    return cloneLayoutStateSnapshot(previous);
  }

  public redo(currentState: RedDokiaLayoutState): RedDokiaLayoutState | null {
    if (this.future.length === 0) return null;
    const next = this.future.pop()!;
    this.past.push(cloneLayoutStateSnapshot(currentState));
    if (this.past.length > this.maxEntries) {
      this.past.shift();
    }
    return cloneLayoutStateSnapshot(next);
  }

  public canUndo(): boolean {
    return this.past.length > 0;
  }

  public canRedo(): boolean {
    return this.future.length > 0;
  }

  public clear(): void {
    this.past.length = 0;
    this.future.length = 0;
  }

  public getCounts(): { undoCount: number; redoCount: number } {
    return {
      undoCount: this.past.length,
      redoCount: this.future.length
    };
  }
}
