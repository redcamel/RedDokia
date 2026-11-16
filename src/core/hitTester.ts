import type {
  DockHitTarget,
  DockZone,
  EdgeSlot,
  GroupGeometry,
  Rect,
  RedDokiaFloatingGroup
} from './types';
import { TAB_HEADER_HEIGHT } from './geometrySolver';

/**
 * Allocates a reusable `DockHitTarget` buffer for zero-allocation drag hit-testing.
 * @ko 드래그 히트 테스트 시 힙 할당 없이 재사용할 수 있는 `DockHitTarget` 결과 버퍼를 생성합니다.
 *
 * @returns Initialized empty dock hit target buffer.
 * @ko @returns 빈 상태로 초기화된 도킹 히트 타겟 버퍼.
 */
export function createDockHitTargetBuffer(): DockHitTarget {
  return {
    kind: 'none',
    groupId: null,
    zone: null,
    edgeSlot: null,
    tabInsertIndex: null,
    previewRect: { top: 0, left: 0, width: 0, height: 0 }
  };
}

// Shared reusable buffer for allocation-free hit testing when no caller buffer is supplied
const _defaultHitBuffer: DockHitTarget = createDockHitTargetBuffer();

function resetHitBuffer(out: DockHitTarget): DockHitTarget {
  out.kind = 'none';
  out.groupId = null;
  out.zone = null;
  out.edgeSlot = null;
  out.tabInsertIndex = null;
  out.previewRect.top = 0;
  out.previewRect.left = 0;
  out.previewRect.width = 0;
  out.previewRect.height = 0;
  return out;
}

const ROOT_EDGE_MARGIN = 8;
const ROOT_TOP_EDGE_MARGIN = 5;

function writeTearOffFloatPreview(
  out: DockHitTarget,
  localX: number,
  localY: number,
  containerWidth: number,
  containerHeight: number
): DockHitTarget {
  out.kind = 'tear-off-float';
  const floatW = Math.min(
    Math.max(260, containerWidth - 24),
    Math.max(280, Math.round(containerWidth * 0.42))
  );
  const floatH = Math.min(
    Math.max(200, containerHeight - 24),
    Math.max(220, Math.round(containerHeight * 0.46))
  );
  const maxLeft = Math.max(12, containerWidth - floatW - 12);
  const maxTop = Math.max(12, containerHeight - floatH - 12);

  out.previewRect.width = floatW;
  out.previewRect.height = floatH;
  out.previewRect.left = Math.max(
    12,
    Math.min(maxLeft, Math.round(localX - floatW * 0.5))
  );
  out.previewRect.top = Math.max(
    12,
    Math.min(maxTop, Math.round(localY - TAB_HEADER_HEIGHT * 0.5))
  );
  return out;
}

/**
 * Resolves the active dock drop target and preview rectangle for a pointer coordinate without heap allocations.
 * @ko 포인터 좌표에 대응하는 도킹 드롭 타겟과 프리뷰 사각형을 힙 메모리 할당 없이 계산합니다.
 *
 * @remarks
 * Evaluates targets in priority order: forced tear-off float, hovered edge bar slot, out-of-bounds tear-off, root container edges, topmost floating window (`zOrder`), overlay edge drawers, and tiled grid groups. Mutates `targetBuffer` in place.
 * @ko @remarks
 * 강제 플로팅 분리, 가장자리 슬롯 호버, 컨테이너 외부 분리, 루트 외곽 영역, 최상위(`zOrder`) 플로팅 창, 오버레이 드로어, 타일 그리드 그룹 순의 우선순위로 판정하며 `targetBuffer`를 인플레이스로 갱신합니다.
 *
 * @param localX - Pointer X coordinate relative to the workbench container in pixels.
 * @ko @param localX - 워크벤치 컨테이너 기준 포인터 X 좌표 (px).
 * @param localY - Pointer Y coordinate relative to the workbench container in pixels.
 * @ko @param localY - 워크벤치 컨테이너 기준 포인터 Y 좌표 (px).
 * @param containerWidth - Workbench container width in pixels.
 * @ko @param containerWidth - 워크벤치 컨테이너 너비 (px).
 * @param containerHeight - Workbench container height in pixels.
 * @ko @param containerHeight - 워크벤치 컨테이너 높이 (px).
 * @param groupRects - Solved group geometry dictionary keyed by group ID.
 * @ko @param groupRects - 그룹 ID를 키로 하는 계산된 그룹 기하 맵.
 * @param edgeHoverSlot - Hovered edge bar slot, or `null`.
 * @ko @param edgeHoverSlot - 현재 호버 중인 가장자리 바 슬롯 또는 `null`.
 * @param targetBuffer - Reusable output buffer mutated in place.
 * @ko @param targetBuffer - 인플레이스로 결과를 기록할 재사용 출력 버퍼.
 * @param floatingGroups - Optional active floating window groups.
 * @ko @param floatingGroups - 활성 플로팅 창 그룹 목록.
 * @param sourceGroupId - Optional ID of the group from which the drag originated.
 * @ko @param sourceGroupId - 드래그가 시작된 원본 그룹 ID.
 * @param isGroupDrag - Whether an entire group header is being dragged rather than a single tab.
 * @ko @param isGroupDrag - 단일 탭이 아닌 그룹 전체 헤더 드래그 여부.
 * @param forceTearOffFloat - Whether modifier keys force immediate tear-off floating preview.
 * @ko @param forceTearOffFloat - 보조 키 입력 등으로 즉시 플로팅 분리 프리뷰를 강제할지 여부.
 * @returns Mutated `targetBuffer` describing the resolved hit target and preview bounds.
 * @ko @returns 판정된 도킹 타겟 및 프리뷰 영역 정보가 기록된 `targetBuffer`.
 */
export function hitTestDockTarget(
  localX: number,
  localY: number,
  containerWidth: number,
  containerHeight: number,
  groupRects: Record<string, GroupGeometry>,
  edgeHoverSlot: EdgeSlot | null = null,
  targetBuffer: DockHitTarget = _defaultHitBuffer,
  floatingGroups?: RedDokiaFloatingGroup[],
  sourceGroupId?: string | null,
  isGroupDrag = false,
  forceTearOffFloat = false,
  isEdgeBarDrag = false
): DockHitTarget {
  const out = resetHitBuffer(targetBuffer);

  if (forceTearOffFloat && !isEdgeBarDrag) {
    return writeTearOffFloatPreview(
      out,
      localX,
      localY,
      containerWidth,
      containerHeight
    );
  }

  if (edgeHoverSlot) {
    out.kind = 'edge-slot';
    out.edgeSlot = edgeHoverSlot;
    if (edgeHoverSlot === 'left-top') {
      out.previewRect.top = 0;
      out.previewRect.left = 0;
      out.previewRect.width = Math.min(260, Math.round(containerWidth * 0.25));
      out.previewRect.height = Math.round(containerHeight * 0.5);
    } else if (edgeHoverSlot === 'left-bottom') {
      out.previewRect.top = Math.round(containerHeight * 0.5);
      out.previewRect.left = 0;
      out.previewRect.width = Math.min(260, Math.round(containerWidth * 0.25));
      out.previewRect.height = Math.round(containerHeight * 0.5);
    } else if (edgeHoverSlot === 'right-top') {
      const w = Math.min(260, Math.round(containerWidth * 0.25));
      out.previewRect.top = 0;
      out.previewRect.left = containerWidth - w;
      out.previewRect.width = w;
      out.previewRect.height = Math.round(containerHeight * 0.5);
    } else if (edgeHoverSlot === 'right-bottom') {
      const w = Math.min(260, Math.round(containerWidth * 0.25));
      out.previewRect.top = Math.round(containerHeight * 0.5);
      out.previewRect.left = containerWidth - w;
      out.previewRect.width = w;
      out.previewRect.height = Math.round(containerHeight * 0.5);
    } else if (edgeHoverSlot === 'bottom-left') {
      const h = Math.min(220, Math.round(containerHeight * 0.32));
      out.previewRect.top = containerHeight - h;
      out.previewRect.left = 0;
      out.previewRect.width = Math.round(containerWidth * 0.5);
      out.previewRect.height = h;
    } else if (edgeHoverSlot === 'bottom-right') {
      const h = Math.min(220, Math.round(containerHeight * 0.32));
      const halfW = Math.round(containerWidth * 0.5);
      out.previewRect.top = containerHeight - h;
      out.previewRect.left = containerWidth - halfW;
      out.previewRect.width = halfW;
      out.previewRect.height = h;
    }
    return out;
  }

  if (isEdgeBarDrag) {
    for (let pass = 0; pass < 2; pass++) {
      const matchDrawer = pass === 0;
      for (const gId in groupRects) {
        const g = groupRects[gId];
        if (Boolean(g.drawer) !== matchDrawer) continue;
        if (g.collapsed || g.width <= 1 || g.height <= 1) continue;
        if (!g.node.edgeBar && !g.node.drawer) continue;
        const slot = g.node.edgeSlot;
        if (!slot) continue;

        if (
          localX >= g.left &&
          localX <= g.left + g.width &&
          localY >= g.top &&
          localY <= g.top + g.height
        ) {
          if (
            slot === 'left-top' ||
            slot === 'left-bottom' ||
            slot === 'right-top' ||
            slot === 'right-bottom'
          ) {
            const side = slot.startsWith('right') ? 'right' : 'left';
            const relY = (localY - g.top) / Math.max(1, g.height);
            out.kind = 'edge-slot';
            if (relY < 0.25) {
              out.edgeSlot = `${side}-top` as EdgeSlot;
              out.previewRect.top = g.top;
              out.previewRect.left = g.left;
              out.previewRect.width = g.width;
              out.previewRect.height = Math.round(g.height * 0.5);
            } else if (relY > 0.75) {
              const halfH = Math.round(g.height * 0.5);
              out.edgeSlot = `${side}-bottom` as EdgeSlot;
              out.previewRect.top = g.top + g.height - halfH;
              out.previewRect.left = g.left;
              out.previewRect.width = g.width;
              out.previewRect.height = halfH;
            } else {
              out.edgeSlot = slot;
              out.previewRect.top = g.top;
              out.previewRect.left = g.left;
              out.previewRect.width = g.width;
              out.previewRect.height = g.height;
            }
          } else {
            const relX = (localX - g.left) / Math.max(1, g.width);
            out.kind = 'edge-slot';
            if (relX < 0.25) {
              out.edgeSlot = 'bottom-left';
              out.previewRect.top = g.top;
              out.previewRect.left = g.left;
              out.previewRect.width = Math.round(g.width * 0.5);
              out.previewRect.height = g.height;
            } else if (relX > 0.75) {
              const halfW = Math.round(g.width * 0.5);
              out.edgeSlot = 'bottom-right';
              out.previewRect.top = g.top;
              out.previewRect.left = g.left + g.width - halfW;
              out.previewRect.width = halfW;
              out.previewRect.height = g.height;
            } else {
              out.edgeSlot = slot;
              out.previewRect.top = g.top;
              out.previewRect.left = g.left;
              out.previewRect.width = g.width;
              out.previewRect.height = g.height;
            }
          }
          return out;
        }
      }
    }
    return out;
  }

  // Out-of-bounds pointer tears the view off into a floating window preview
  if (
    localX < 0 ||
    localY < 0 ||
    localX > containerWidth ||
    localY > containerHeight
  ) {
    return writeTearOffFloatPreview(
      out,
      localX,
      localY,
      containerWidth,
      containerHeight
    );
  }

  if (localY <= ROOT_TOP_EDGE_MARGIN) {
    out.kind = 'root-zone';
    out.zone = 'top';
    out.previewRect.top = 0;
    out.previewRect.left = 0;
    out.previewRect.width = containerWidth;
    out.previewRect.height = Math.round(containerHeight * 0.22);
    return out;
  }
  if (localY >= containerHeight - ROOT_EDGE_MARGIN) {
    const h = Math.round(containerHeight * 0.22);
    out.kind = 'root-zone';
    out.zone = 'bottom';
    out.previewRect.top = containerHeight - h;
    out.previewRect.left = 0;
    out.previewRect.width = containerWidth;
    out.previewRect.height = h;
    return out;
  }
  if (localX <= ROOT_EDGE_MARGIN) {
    out.kind = 'root-zone';
    out.zone = 'left';
    out.previewRect.top = 0;
    out.previewRect.left = 0;
    out.previewRect.width = Math.round(containerWidth * 0.22);
    out.previewRect.height = containerHeight;
    return out;
  }
  if (localX >= containerWidth - ROOT_EDGE_MARGIN) {
    const w = Math.round(containerWidth * 0.22);
    out.kind = 'root-zone';
    out.zone = 'right';
    out.previewRect.top = 0;
    out.previewRect.left = containerWidth - w;
    out.previewRect.width = w;
    out.previewRect.height = containerHeight;
    return out;
  }

  // Select the topmost floating window by zOrder before testing underlying grid groups
  if (!isGroupDrag && floatingGroups && floatingGroups.length > 0) {
    let bestFg: RedDokiaFloatingGroup | null = null;
    let bestZ = -Infinity;
    let bestEffLeft = 0;
    let bestEffTop = 0;
    let bestEffWidth = 0;
    let bestEffHeight = 0;

    for (let i = 0; i < floatingGroups.length; i++) {
      const fg = floatingGroups[i];
      if (!fg) continue;
      const isMax = Boolean(fg.maximized);
      const isRolledUp = Boolean(fg.collapsed && !isMax);
      const effLeft = isMax ? 0 : fg.left;
      const effTop = isMax ? 0 : fg.top;
      const effWidth = isMax ? containerWidth : fg.width;
      const effHeight = isMax
        ? containerHeight
        : isRolledUp
          ? TAB_HEADER_HEIGHT
          : fg.height;

      if (
        localX >= effLeft &&
        localX <= effLeft + effWidth &&
        localY >= effTop &&
        localY <= effTop + effHeight
      ) {
        const z = fg.zOrder || 0;
        if (z >= bestZ) {
          bestZ = z;
          bestFg = fg;
          bestEffLeft = effLeft;
          bestEffTop = effTop;
          bestEffWidth = effWidth;
          bestEffHeight = effHeight;
        }
      }
    }

    if (bestFg) {

      if (localY <= bestEffTop + TAB_HEADER_HEIGHT) {
        const viewCount = bestFg.views.length;
        const approxTabWidth = 116;
        const offsetX = Math.max(0, localX - bestEffLeft - 44);
        const insertIdx = Math.min(
          viewCount,
          Math.max(
            0,
            Math.floor((offsetX + approxTabWidth * 0.5) / approxTabWidth)
          )
        );

        out.kind = 'tab-bar';
        out.groupId = bestFg.id;
        out.tabInsertIndex = insertIdx;

        const indicatorLeft = Math.min(
          bestEffLeft + bestEffWidth - 8,
          bestEffLeft + 44 + insertIdx * approxTabWidth
        );
        out.previewRect.top = bestEffTop + 4;
        out.previewRect.left = indicatorLeft;
        out.previewRect.width = 4;
        out.previewRect.height = TAB_HEADER_HEIGHT - 8;
        return out;
      }

      if (bestFg.id !== sourceGroupId) {
        out.kind = 'floating-group';
        out.groupId = bestFg.id;
        out.zone = 'center';
        out.previewRect.top = bestEffTop;
        out.previewRect.left = bestEffLeft;
        out.previewRect.width = bestEffWidth;
        out.previewRect.height = bestEffHeight;
      }
      return out;
    }
  }

  // Two-pass scan tests overlay edge drawers (pass 0) ahead of tiled grid groups (pass 1)
  for (let pass = 0; pass < 2; pass++) {
    const matchDrawer = pass === 0;
    for (const gId in groupRects) {
      const g = groupRects[gId];
      if (Boolean(g.drawer) !== matchDrawer) continue;
      if (g.collapsed || g.width <= 1 || g.height <= 1) continue;
      if (
        localX >= g.left &&
        localX <= g.left + g.width &&
        localY >= g.top &&
        localY <= g.top + g.height
      ) {
        if (g.node.locked || g.node.edgeBar) {
          return writeTearOffFloatPreview(
            out,
            localX,
            localY,
            containerWidth,
            containerHeight
          );
        }

        const hasHeader = g.node.showHeader !== false;

        if (hasHeader && localY <= g.top + TAB_HEADER_HEIGHT) {
          const viewCount = g.node.views.length;
          const approxTabWidth = 128;
          const offsetX = Math.max(0, localX - g.left - 6);
          const insertIdx = Math.min(
            viewCount,
            Math.max(
              0,
              Math.floor((offsetX + approxTabWidth * 0.5) / approxTabWidth)
            )
          );

          out.kind = 'tab-bar';
          out.groupId = gId;
          out.tabInsertIndex = insertIdx;

          const indicatorLeft = Math.min(
            g.left + g.width - 8,
            g.left + 6 + insertIdx * approxTabWidth
          );
          out.previewRect.top = g.top + 4;
          out.previewRect.left = indicatorLeft;
          out.previewRect.width = 4;
          out.previewRect.height = TAB_HEADER_HEIGHT - 8;
          return out;
        }

        const headerOffset = hasHeader ? TAB_HEADER_HEIGHT : 0;
        const bodyTop = g.top + headerOffset;
        const bodyHeight = Math.max(1, g.height - headerOffset);
        const relX = (localX - g.left) / g.width;
        const relY = (localY - bodyTop) / bodyHeight;
        const edgeThreshold = 0.25;

        let zone: DockZone = 'center';
        if (relX < edgeThreshold) {
          zone = 'left';
        } else if (relX > 1 - edgeThreshold) {
          zone = 'right';
        } else if (relY < edgeThreshold) {
          zone = 'top';
        } else if (relY > 1 - edgeThreshold) {
          zone = 'bottom';
        }

        out.kind = 'group-zone';
        out.groupId = gId;
        out.zone = zone;

        const p: Rect = out.previewRect;
        if (zone === 'center') {
          p.top = g.top;
          p.left = g.left;
          p.width = g.width;
          p.height = g.height;
        } else if (zone === 'left') {
          p.top = g.top;
          p.left = g.left;
          p.width = Math.round(g.width * 0.5);
          p.height = g.height;
        } else if (zone === 'right') {
          const halfW = Math.round(g.width * 0.5);
          p.top = g.top;
          p.left = g.left + g.width - halfW;
          p.width = halfW;
          p.height = g.height;
        } else if (zone === 'top') {
          p.top = g.top;
          p.left = g.left;
          p.width = g.width;
          p.height = Math.round(g.height * 0.5);
        } else {
          const halfH = Math.round(g.height * 0.5);
          p.top = g.top + g.height - halfH;
          p.left = g.left;
          p.width = g.width;
          p.height = halfH;
        }
        return out;
      }
    }
  }

  return out;
}
