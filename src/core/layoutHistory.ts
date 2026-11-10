import type {
  LayoutNode,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState
} from '../types';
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
 * Creates a deep structural clone of a workbench layout state snapshot for undo/redo storage.
 * @ko 실행 취소 및 다시 실행 기록 보관을 위해 워크벤치 레이아웃 상태 스냅샷을 깊은 복제합니다.
 *
 * @param state - Source layout state to clone.
 * @ko @param state - 복제할 원본 레이아웃 상태.
 * @returns Isolated layout state copy safe from subsequent in-place mutations.
 * @ko @returns 이후의 인플레이스 변경으로부터 격리된 레이아웃 상태 사본.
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
 * Checks whether two layout trees differ in structural topology, sizing, collapse state, or view membership.
 * @ko 두 레이아웃 트리 간에 구조적 토폴로지, 크기, 접힘 상태 또는 뷰 구성의 차이가 있는지 판별합니다.
 *
 * @remarks
 * Ignores transient selection fields such as `activeViewId` so routine tab focus changes do not pollute structural undo history.
 * @ko @remarks
 * `activeViewId` 같은 일시적인 포커스 전환은 무시하여 단순 탭 클릭이 구조적 실행 취소 이력을 오염시키지 않도록 합니다.
 *
 * @param a - Previous layout tree node.
 * @ko @param a - 이전 레이아웃 트리 노드.
 * @param b - Next layout tree node.
 * @ko @param b - 다음 레이아웃 트리 노드.
 * @returns `true` if a structural difference is detected; otherwise `false`.
 * @ko @returns 구조적 변경이 감지되면 `true`, 아니면 `false`.
 */
export function isStructuralTreeChange(a: LayoutNode, b: LayoutNode): boolean {
  if (a === b) return false;
  if (
    a.type !== b.type ||
    a.id !== b.id ||
    a.size !== b.size ||
    Boolean(a.collapsed) !== Boolean(b.collapsed)
  ) {
    return true;
  }

  // Ignore transient activeViewId/cachedSize changes so tab clicks do not pollute structural undo history
  if (a.type === 'group' && b.type === 'group') {
    if (Boolean(a.isCenterRootGroup) !== Boolean(b.isCenterRootGroup)) {
      return true;
    }
    if (Boolean(a.showHeader !== false) !== Boolean(b.showHeader !== false)) {
      return true;
    }
    if (Boolean(a.locked) !== Boolean(b.locked)) {
      return true;
    }
    if (a.edgeSlot !== b.edgeSlot) return true;
    if (a.views.length !== b.views.length) return true;
    for (let i = 0; i < a.views.length; i++) {
      if (a.views[i] !== b.views[i]) return true;
    }
    return false;
  }

  if (a.type === 'split' && b.type === 'split') {
    if (Boolean(a.isCenterStage) !== Boolean(b.isCenterStage)) {
      return true;
    }
    if (a.orientation !== b.orientation) return true;
    if (a.children.length !== b.children.length) return true;
    for (let i = 0; i < a.children.length; i++) {
      if (isStructuralTreeChange(a.children[i], b.children[i])) {
        return true;
      }
    }
    return false;
  }

  return true;
}

/**
 * Determines whether two workbench states differ in layout structure, floating windows, edge bars, or drawer modes.
 * @ko 두 워크벤치 상태 간에 그리드 구조, 플로팅 창, 가장자리 바 또는 드로어 모드의 변경이 있는지 판별합니다.
 *
 * @param prev - Previous workbench layout state.
 * @ko @param prev - 이전 워크벤치 레이아웃 상태.
 * @param next - Next workbench layout state.
 * @ko @param next - 다음 워크벤치 레이아웃 상태.
 * @returns `true` if a history-worthy structural layout change occurred; otherwise `false`.
 * @ko @returns 히스토리에 기록할 구조적 레이아웃 변경이 발생했으면 `true`, 아니면 `false`.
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
  const prevDrawers = prev.edgeDrawerSlots;
  const nextDrawers = next.edgeDrawerSlots;
  if (prevDrawers !== nextDrawers) {
    const slots = [
      'left-top',
      'left-bottom',
      'right-top',
      'right-bottom',
      'bottom'
    ] as const;
    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      if (Boolean(prevDrawers?.[s]) !== Boolean(nextDrawers?.[s])) {
        return true;
      }
    }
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
      Boolean(pf.collapsed) !== Boolean(nf.collapsed) ||
      Boolean(pf.maximized) !== Boolean(nf.maximized) ||
      pf.views.length !== nf.views.length
    ) {
      return true;
    }
    for (let j = 0; j < pf.views.length; j++) {
      if (pf.views[j] !== nf.views[j]) return true;
    }
  }

  return isStructuralTreeChange(prev.rootGrid, next.rootGrid);
}

/**
 * Bounded undo/redo stack manager for structural workbench layout state transitions.
 * @ko 워크벤치의 구조적 레이아웃 상태 전이를 관리하는 고정 용량 실행 취소/다시 실행 매니저입니다.
 */
export class LayoutHistoryManager {
  private past: RedDokiaLayoutState[] = [];
  private future: RedDokiaLayoutState[] = [];
  private readonly maxEntries: number;

  /**
   * Creates a bounded layout history manager.
   * @ko 최대 보관 개수가 지정된 레이아웃 히스토리 매니저를 생성합니다.
   *
   * @param maxEntries - Maximum number of undo snapshots retained.
   * @ko @param maxEntries - 보관할 최대 실행 취소 스냅샷 개수.
   */
  constructor(maxEntries: number = DEFAULT_MAX_HISTORY) {
    this.maxEntries = Math.max(1, maxEntries);
  }

  /**
   * Records the previous layout state onto the undo stack and clears the redo stack.
   * @ko 이전 레이아웃 상태를 실행 취소 스택에 기록하고 다시 실행 스택을 비웁니다.
   *
   * @param prevState - Layout state prior to the structural mutation.
   * @ko @param prevState - 구조적 변경 직전의 레이아웃 상태.
   */
  public push(prevState: RedDokiaLayoutState): void {
    const snapshot = cloneLayoutStateSnapshot(prevState);
    this.past.push(snapshot);
    if (this.past.length > this.maxEntries) {
      this.past.shift();
    }
    // Clear redo stack whenever a new structural state diverges from history
    this.future.length = 0;
  }

  /**
   * Restores the most recent state from the undo stack and pushes `currentState` onto the redo stack.
   * @ko 실행 취소 스택에서 가장 최근 상태를 복원하고 현재 상태를 다시 실행 스택에 저장합니다.
   *
   * @param currentState - Current active layout state before undoing.
   * @ko @param currentState - 실행 취소 전의 현재 활성 레이아웃 상태.
   * @returns Restored previous layout state, or `null` when undo history is empty.
   * @ko @returns 복원된 이전 레이아웃 상태, 또는 이력이 비어 있으면 `null`.
   */
  public undo(currentState: RedDokiaLayoutState): RedDokiaLayoutState | null {
    if (this.past.length === 0) return null;
    const previous = this.past.pop()!;
    this.future.push(cloneLayoutStateSnapshot(currentState));
    return cloneLayoutStateSnapshot(previous);
  }

  /**
   * Reapplies the next state from the redo stack and records `currentState` back onto the undo stack.
   * @ko 다시 실행 스택에서 다음 상태를 재적용하고 현재 상태를 실행 취소 스택에 되돌려 기록합니다.
   *
   * @param currentState - Current active layout state before redoing.
   * @ko @param currentState - 다시 실행 전의 현재 활성 레이아웃 상태.
   * @returns Reapplied layout state, or `null` when redo history is empty.
   * @ko @returns 재적용된 레이아웃 상태, 또는 다시 실행 이력이 비어 있으면 `null`.
   */
  public redo(currentState: RedDokiaLayoutState): RedDokiaLayoutState | null {
    if (this.future.length === 0) return null;
    const next = this.future.pop()!;
    this.past.push(cloneLayoutStateSnapshot(currentState));
    if (this.past.length > this.maxEntries) {
      this.past.shift();
    }
    return cloneLayoutStateSnapshot(next);
  }

  /**
   * Checks whether at least one undo snapshot is available.
   * @ko 실행 취소 가능한 스냅샷이 하나 이상 존재하는지 확인합니다.
   *
   * @returns `true` if undo is available; otherwise `false`.
   * @ko @returns 실행 취소가 가능하면 `true`, 아니면 `false`.
   */
  public canUndo(): boolean {
    return this.past.length > 0;
  }

  /**
   * Checks whether at least one redo snapshot is available.
   * @ko 다시 실행 가능한 스냅샷이 하나 이상 존재하는지 확인합니다.
   *
   * @returns `true` if redo is available; otherwise `false`.
   * @ko @returns 다시 실행이 가능하면 `true`, 아니면 `false`.
   */
  public canRedo(): boolean {
    return this.future.length > 0;
  }

  /**
   * Clears both undo and redo history stacks.
   * @ko 실행 취소 및 다시 실행 히스토리 스택을 모두 초기화합니다.
   */
  public clear(): void {
    this.past.length = 0;
    this.future.length = 0;
  }
}
