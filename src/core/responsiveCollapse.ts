import type {
  GroupNode,
  LayoutNode,
  ResponsiveCollapsePolicy,
  SplitNode
} from '../types';
import { cloneLayoutTree, scanEdgeGroups } from './treeOps';

export type AutoCollapseTarget = 'right' | 'left' | 'bottom';

export interface ResolvedResponsivePolicy {
  enabled: boolean;
  rightCollapseWidth: number;
  leftCollapseWidth: number;
  bottomCollapseHeight: number;
  hysteresisPx: number;
}

export function resolveResponsiveCollapsePolicy(
  input?: boolean | ResponsiveCollapsePolicy
): ResolvedResponsivePolicy {
  if (!input) {
    return {
      enabled: false,
      rightCollapseWidth: 920,
      leftCollapseWidth: 680,
      bottomCollapseHeight: 480,
      hysteresisPx: 32
    };
  }
  if (input === true) {
    return {
      enabled: true,
      rightCollapseWidth: 920,
      leftCollapseWidth: 680,
      bottomCollapseHeight: 480,
      hysteresisPx: 32
    };
  }
  return {
    enabled: input.enabled ?? true,
    rightCollapseWidth: input.rightCollapseWidth ?? 920,
    leftCollapseWidth: input.leftCollapseWidth ?? 680,
    bottomCollapseHeight: input.bottomCollapseHeight ?? 480,
    hysteresisPx: input.hysteresisPx ?? 32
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
      if (
        (node.type === 'group' && node.isCenterRootGroup) ||
        (node.type === 'split' && node.isCenterStage)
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
        node.cachedSize = node.size || 220;
        node.collapsed = true;
      } else {
        node.size = node.cachedSize || 220;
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
  const scanned = scanEdgeGroups(root);
  if (target === 'right') {
    return scanned.rightCol || scanned.rightTop || scanned.rightBottom;
  }
  if (target === 'left') {
    return scanned.leftCol || scanned.leftTop || scanned.leftBottom;
  }
  return scanned.bottom;
}

function isEdgeTargetVisible(root: SplitNode, target: AutoCollapseTarget): boolean {
  const scanned = scanEdgeGroups(root);
  if (target === 'right') return scanned.rightVisible;
  if (target === 'left') return scanned.leftVisible;
  return Boolean(
    scanned.bottom && !scanned.bottom.collapsed && scanned.bottom.views.length > 0
  );
}

/**
 * SPEC 28: 뷰포트 크기에 따라 우선순위(우측 → 좌측 → 하단) 기반으로 외곽 슬롯을 자동 접거나 복원합니다.
 * - 사용자가 직접 수동으로 접은 슬롯은 `autoCollapsedTargets`에 없으므로 화면이 넓어져도 강제로 열지 않습니다.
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
  const policy = resolveResponsiveCollapsePolicy(policyInput);
  if (!policy.enabled || containerWidth <= 0 || containerHeight <= 0) {
    return {
      nextRoot: root,
      nextAutoCollapsed: new Set(autoCollapsedTargets),
      changed: false
    };
  }

  let workingRoot: SplitNode | null = null;
  const nextAuto = new Set<AutoCollapseTarget>(autoCollapsedTargets);
  let mutated = false;

  const ensureCloned = (): SplitNode => {
    if (!workingRoot) {
      workingRoot = cloneLayoutTree(root);
    }
    return workingRoot;
  };

  // 1. 우측 사이드바 평가
  if (containerWidth < policy.rightCollapseWidth) {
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
    containerWidth >= policy.rightCollapseWidth + policy.hysteresisPx &&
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

  // 2. 좌측 사이드바 평가
  if (containerWidth < policy.leftCollapseWidth) {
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
    containerWidth >= policy.leftCollapseWidth + policy.hysteresisPx &&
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

  // 3. 하단 패널 평가
  if (containerHeight < policy.bottomCollapseHeight) {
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
    containerHeight >= policy.bottomCollapseHeight + policy.hysteresisPx &&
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
