import type {
  GroupNode,
  LayoutNode,
  ResponsiveCollapsePolicy,
  SplitNode
} from './types';
import { cloneLayoutTree, scanEdgeGroups } from './treeOps';

/**
 * Edge docking area managed by automatic responsive viewport collapse.
 * @ko 반응형 뷰포트 축소 시 자동으로 접히고 펼쳐지는 가장자리 도킹 영역 식별자.
 */
export type AutoCollapseTarget = 'right' | 'left' | 'bottom';

/**
 * Normalized responsive collapse thresholds and hysteresis settings in pixels.
 * @ko 정규화된 반응형 자동 접힘 임계값 및 히스테리시스 설정 (px).
 */
export interface ResolvedResponsivePolicy {
  /**
   * Whether responsive auto-collapse is active.
   * @ko 반응형 자동 접힘 활성화 여부.
   */
  enabled: boolean;
  /**
   * Container width threshold below which the right sidebar collapses in pixels.
   * @ko 우측 사이드바가 자동으로 접히는 컨테이너 너비 임계값 (px).
   */
  rightCollapseWidth: number;
  /**
   * Container width threshold below which the left sidebar collapses in pixels.
   * @ko 좌측 사이드바가 자동으로 접히는 컨테이너 너비 임계값 (px).
   */
  leftCollapseWidth: number;
  /**
   * Container height threshold below which the bottom panel collapses in pixels.
   * @ko 하단 패널이 자동으로 접히는 컨테이너 높이 임계값 (px).
   */
  bottomCollapseHeight: number;
  /**
   * Extra pixel margin required above the collapse threshold before auto-expanding.
   * @ko 자동 재확장 시 진동을 방지하기 위해 임계값에 추가로 요구되는 여유 폭 (px).
   */
  hysteresisPx: number;
}

/**
 * Resolves a boolean shorthand or partial policy configuration into concrete pixel thresholds.
 * @ko 불리언 단축값 또는 부분 정책 설정을 구체적인 픽셀 임계값 객체로 정규화합니다.
 *
 * @param input - Boolean toggle or partial responsive collapse policy.
 * @ko @param input - 불리언 토글 값 또는 부분 반응형 접힘 정책 객체.
 * @returns Fully populated responsive collapse policy.
 * @ko @returns 기본값이 채워진 정규화된 반응형 접힘 정책.
 */
export function resolveResponsiveCollapsePolicy(
  input?: boolean | ResponsiveCollapsePolicy
): ResolvedResponsivePolicy {
  if (!input) {
    return {
      enabled: false,
      rightCollapseWidth: 800,
      leftCollapseWidth: 640,
      bottomCollapseHeight: 480,
      hysteresisPx: 32
    };
  }
  if (input === true) {
    return {
      enabled: true,
      rightCollapseWidth: 800,
      leftCollapseWidth: 640,
      bottomCollapseHeight: 480,
      hysteresisPx: 32
    };
  }
  const {
    enabled = true,
    rightCollapseWidth = 800,
    leftCollapseWidth = 640,
    bottomCollapseHeight = 480,
    hysteresisPx = 32
  } = input;
  return {
    enabled,
    rightCollapseWidth,
    leftCollapseWidth,
    bottomCollapseHeight,
    hysteresisPx
  };
}

function setNodeCollapsedById(
  root: SplitNode,
  targetId: string,
  collapsed: boolean
): boolean {
  let changed = false;

  function walk(node: LayoutNode, parentSplit: SplitNode | null = null): boolean {
    if (node.id === targetId) {
      // Never collapse the protected contents stage or empty groups
      if (
        (node.type === 'group' && node.isContentsRootGroup) ||
        (node.type === 'split' && node.isContentsStage)
      ) {
        return true;
      }
      if (node.type === 'group' && node.views.length === 0) {
        return true;
      }
      if (Boolean(node.collapsed) === collapsed) {
        return true;
      }
      if (collapsed) {
        node.cachedSize = node.size || 240;
        node.collapsed = true;
      } else {
        node.size = node.cachedSize || 240;
        node.collapsed = false;
        if (parentSplit) parentSplit.collapsed = false;
        if (
          node.type === 'split' &&
          node.children.every(
            c => c.collapsed || (c.type === 'group' && c.views.length === 0)
          )
        ) {
          for (let i = 0; i < node.children.length; i++) {
            const c = node.children[i];
            if (c.type === 'group' && c.views.length > 0) {
              c.collapsed = false;
            }
          }
        }
      }
      changed = true;
      return true;
    }
    if (node.type === 'split') {
      for (let i = 0; i < node.children.length; i++) {
        if (walk(node.children[i], node)) return true;
      }
    }
    return false;
  }

  walk(root, null);
  return changed;
}

function getEdgeTargetNode(
  root: SplitNode,
  target: AutoCollapseTarget
): SplitNode | GroupNode | null {
  const {
    rightCol,
    rightTopEdgeBar,
    rightBottomEdgeBar,
    leftCol,
    leftTopEdgeBar,
    leftBottomEdgeBar,
    bottomRow,
    bottomLeftEdgeBar,
    bottomRightEdgeBar
  } = scanEdgeGroups(root);
  if (target === 'right') {
    return rightCol || rightTopEdgeBar || rightBottomEdgeBar;
  }
  if (target === 'left') {
    return leftCol || leftTopEdgeBar || leftBottomEdgeBar;
  }
  return bottomRow || bottomLeftEdgeBar || bottomRightEdgeBar;
}

function isEdgeTargetVisible(root: SplitNode, target: AutoCollapseTarget): boolean {
  const { rightVisible, leftVisible, bottomVisible } = scanEdgeGroups(root);
  if (target === 'right') return rightVisible;
  if (target === 'left') return leftVisible;
  return bottomVisible;
}

/**
 * Evaluates container dimensions against responsive thresholds to auto-collapse or restore edge panels.
 * @ko 컨테이너 크기를 반응형 임계값과 비교하여 가장자리 패널을 자동으로 접거나 복원합니다.
 *
 * @remarks
 * Clones the layout tree lazily only when a collapse state transition occurs, and applies `hysteresisPx` before restoring auto-collapsed panels to prevent boundary oscillation.
 * @ko @remarks
 * 접힘 상태 전이가 실제로 발생할 때만 트리를 지연 복제하며, 경계 부근에서의 진동을 막기 위해 자동 접힘 패널 복원 시 `hysteresisPx` 여유 폭을 적용합니다.
 *
 * @param root - Current root split node.
 * @ko @param root - 현재 루트 분할 노드.
 * @param containerWidth - Workbench container width in pixels.
 * @ko @param containerWidth - 워크벤치 컨테이너 너비 (px).
 * @param containerHeight - Workbench container height in pixels.
 * @ko @param containerHeight - 워크벤치 컨테이너 높이 (px).
 * @param policyInput - Responsive collapse policy or boolean toggle.
 * @ko @param policyInput - 반응형 접힘 정책 또는 불리언 토글 값.
 * @param autoCollapsedTargets - Set of edge targets previously collapsed automatically.
 * @ko @param autoCollapsedTargets - 이전에 반응형 규칙에 의해 자동으로 접힌 영역 집합.
 * @returns Next root node, updated auto-collapsed target set, and whether any node changed.
 * @ko @returns 갱신된 루트 노드, 자동 접힘 영역 집합 및 실제 변경 여부를 담은 결과 객체.
 */
export function evaluateResponsiveCollapse(
  root: SplitNode,
  containerWidth: number,
  containerHeight: number,
  policyInput: boolean | ResponsiveCollapsePolicy | undefined,
  autoCollapsedTargets: ReadonlySet<AutoCollapseTarget>
): {
  nextRoot: SplitNode;
  nextAutoCollapsed: Set<AutoCollapseTarget>;
  changed: boolean;
} {
  const {
    enabled,
    rightCollapseWidth,
    leftCollapseWidth,
    bottomCollapseHeight,
    hysteresisPx
  } = resolveResponsiveCollapsePolicy(policyInput);
  if (!enabled || containerWidth <= 0 || containerHeight <= 0) {
    return {
      nextRoot: root,
      nextAutoCollapsed: new Set(autoCollapsedTargets),
      changed: false
    };
  }

  let workingRoot: SplitNode | null = null;
  const nextAuto = new Set<AutoCollapseTarget>(autoCollapsedTargets);
  let mutated = false;

  // Clone lazily on first actual collapse/expand mutation to keep no-op resize ticks allocation-free
  const ensureCloned = (): SplitNode => {
    if (!workingRoot) {
      workingRoot = cloneLayoutTree(root);
    }
    return workingRoot;
  };

  if (containerWidth < rightCollapseWidth) {
    if (isEdgeTargetVisible(workingRoot || root, 'right')) {
      const targetNode = getEdgeTargetNode(workingRoot || root, 'right');
      if (targetNode) {
        const cloned = ensureCloned();
        if (setNodeCollapsedById(cloned, targetNode.id, true)) {
          nextAuto.add('right');
          mutated = true;
        }
      }
    }
  } else if (
    // Apply positive hysteresis before auto-expanding to prevent resize oscillation
    containerWidth >= rightCollapseWidth + hysteresisPx &&
    nextAuto.has('right')
  ) {
    const targetNode = getEdgeTargetNode(workingRoot || root, 'right');
    if (targetNode) {
      const cloned = ensureCloned();
      if (setNodeCollapsedById(cloned, targetNode.id, false)) {
        mutated = true;
      }
    }
    nextAuto.delete('right');
  }

  if (containerWidth < leftCollapseWidth) {
    if (isEdgeTargetVisible(workingRoot || root, 'left')) {
      const targetNode = getEdgeTargetNode(workingRoot || root, 'left');
      if (targetNode) {
        const cloned = ensureCloned();
        if (setNodeCollapsedById(cloned, targetNode.id, true)) {
          nextAuto.add('left');
          mutated = true;
        }
      }
    }
  } else if (
    containerWidth >= leftCollapseWidth + hysteresisPx &&
    nextAuto.has('left')
  ) {
    const targetNode = getEdgeTargetNode(workingRoot || root, 'left');
    if (targetNode) {
      const cloned = ensureCloned();
      if (setNodeCollapsedById(cloned, targetNode.id, false)) {
        mutated = true;
      }
    }
    nextAuto.delete('left');
  }

  if (containerHeight < bottomCollapseHeight) {
    if (isEdgeTargetVisible(workingRoot || root, 'bottom')) {
      const targetNode = getEdgeTargetNode(workingRoot || root, 'bottom');
      if (targetNode) {
        const cloned = ensureCloned();
        if (setNodeCollapsedById(cloned, targetNode.id, true)) {
          nextAuto.add('bottom');
          mutated = true;
        }
      }
    }
  } else if (
    containerHeight >= bottomCollapseHeight + hysteresisPx &&
    nextAuto.has('bottom')
  ) {
    const targetNode = getEdgeTargetNode(workingRoot || root, 'bottom');
    if (targetNode) {
      const cloned = ensureCloned();
      if (setNodeCollapsedById(cloned, targetNode.id, false)) {
        mutated = true;
      }
    }
    nextAuto.delete('bottom');
  }

  return {
    nextRoot: workingRoot || root,
    nextAutoCollapsed: nextAuto,
    changed: mutated
  };
}
