import type {
  DockHitTarget,
  DockZone,
  EdgeSlot,
  GroupGeometry,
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
  const { previewRect } = out;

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
      previewRect.top = 0;
      previewRect.left = 0;
      previewRect.width = Math.min(260, Math.round(containerWidth * 0.25));
      previewRect.height = Math.round(containerHeight * 0.5);
    } else if (edgeHoverSlot === 'left-bottom') {
      previewRect.top = Math.round(containerHeight * 0.5);
      previewRect.left = 0;
      previewRect.width = Math.min(260, Math.round(containerWidth * 0.25));
      previewRect.height = Math.round(containerHeight * 0.5);
    } else if (edgeHoverSlot === 'right-top') {
      const w = Math.min(260, Math.round(containerWidth * 0.25));
      previewRect.top = 0;
      previewRect.left = containerWidth - w;
      previewRect.width = w;
      previewRect.height = Math.round(containerHeight * 0.5);
    } else if (edgeHoverSlot === 'right-bottom') {
      const w = Math.min(260, Math.round(containerWidth * 0.25));
      previewRect.top = Math.round(containerHeight * 0.5);
      previewRect.left = containerWidth - w;
      previewRect.width = w;
      previewRect.height = Math.round(containerHeight * 0.5);
    } else if (edgeHoverSlot === 'bottom-left') {
      const h = Math.min(220, Math.round(containerHeight * 0.32));
      previewRect.top = containerHeight - h;
      previewRect.left = 0;
      previewRect.width = Math.round(containerWidth * 0.5);
      previewRect.height = h;
    } else if (edgeHoverSlot === 'bottom-right') {
      const h = Math.min(220, Math.round(containerHeight * 0.32));
      const halfW = Math.round(containerWidth * 0.5);
      previewRect.top = containerHeight - h;
      previewRect.left = containerWidth - halfW;
      previewRect.width = halfW;
      previewRect.height = h;
    }
    return out;
  }

  if (isEdgeBarDrag) {
    for (let pass = 0; pass < 2; pass++) {
      const matchDrawer = pass === 0;
      for (const gId in groupRects) {
        const {
          drawer,
          collapsed,
          width: gWidth,
          height: gHeight,
          left: gLeft,
          top: gTop,
          node
        } = groupRects[gId];
        if (Boolean(drawer) !== matchDrawer) continue;
        if (collapsed || gWidth <= 1 || gHeight <= 1) continue;
        const { edgeBar, drawer: nodeDrawer, edgeSlot: slot } = node;
        if (!edgeBar && !nodeDrawer) continue;
        if (!slot) continue;

        if (
          localX >= gLeft &&
          localX <= gLeft + gWidth &&
          localY >= gTop &&
          localY <= gTop + gHeight
        ) {
          if (
            slot === 'left-top' ||
            slot === 'left-bottom' ||
            slot === 'right-top' ||
            slot === 'right-bottom'
          ) {
            const side = slot.startsWith('right') ? 'right' : 'left';
            const relY = (localY - gTop) / Math.max(1, gHeight);
            out.kind = 'edge-slot';
            if (relY < 0.25) {
              out.edgeSlot = `${side}-top` as EdgeSlot;
              previewRect.top = gTop;
              previewRect.left = gLeft;
              previewRect.width = gWidth;
              previewRect.height = Math.round(gHeight * 0.5);
            } else if (relY > 0.75) {
              const halfH = Math.round(gHeight * 0.5);
              out.edgeSlot = `${side}-bottom` as EdgeSlot;
              previewRect.top = gTop + gHeight - halfH;
              previewRect.left = gLeft;
              previewRect.width = gWidth;
              previewRect.height = halfH;
            } else {
              out.edgeSlot = slot;
              previewRect.top = gTop;
              previewRect.left = gLeft;
              previewRect.width = gWidth;
              previewRect.height = gHeight;
            }
          } else {
            const relX = (localX - gLeft) / Math.max(1, gWidth);
            out.kind = 'edge-slot';
            if (relX < 0.25) {
              out.edgeSlot = 'bottom-left';
              previewRect.top = gTop;
              previewRect.left = gLeft;
              previewRect.width = Math.round(gWidth * 0.5);
              previewRect.height = gHeight;
            } else if (relX > 0.75) {
              const halfW = Math.round(gWidth * 0.5);
              out.edgeSlot = 'bottom-right';
              previewRect.top = gTop;
              previewRect.left = gLeft + gWidth - halfW;
              previewRect.width = halfW;
              previewRect.height = gHeight;
            } else {
              out.edgeSlot = slot;
              previewRect.top = gTop;
              previewRect.left = gLeft;
              previewRect.width = gWidth;
              previewRect.height = gHeight;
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
    previewRect.top = 0;
    previewRect.left = 0;
    previewRect.width = containerWidth;
    previewRect.height = Math.round(containerHeight * 0.22);
    return out;
  }
  if (localY >= containerHeight - ROOT_EDGE_MARGIN) {
    const h = Math.round(containerHeight * 0.22);
    out.kind = 'root-zone';
    out.zone = 'bottom';
    previewRect.top = containerHeight - h;
    previewRect.left = 0;
    previewRect.width = containerWidth;
    previewRect.height = h;
    return out;
  }
  if (localX <= ROOT_EDGE_MARGIN) {
    out.kind = 'root-zone';
    out.zone = 'left';
    previewRect.top = 0;
    previewRect.left = 0;
    previewRect.width = Math.round(containerWidth * 0.22);
    previewRect.height = containerHeight;
    return out;
  }
  if (localX >= containerWidth - ROOT_EDGE_MARGIN) {
    const w = Math.round(containerWidth * 0.22);
    out.kind = 'root-zone';
    out.zone = 'right';
    previewRect.top = 0;
    previewRect.left = containerWidth - w;
    previewRect.width = w;
    previewRect.height = containerHeight;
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
      const {
        maximized,
        collapsed,
        left: fgLeft,
        top: fgTop,
        width: fgWidth,
        height: fgHeight,
        zOrder
      } = fg;
      const isMax = Boolean(maximized);
      const isRolledUp = Boolean(collapsed && !isMax);
      const effLeft = isMax ? 0 : fgLeft;
      const effTop = isMax ? 0 : fgTop;
      const effWidth = isMax ? containerWidth : fgWidth;
      const effHeight = isMax
        ? containerHeight
        : isRolledUp
          ? TAB_HEADER_HEIGHT
          : fgHeight;

      if (
        localX >= effLeft &&
        localX <= effLeft + effWidth &&
        localY >= effTop &&
        localY <= effTop + effHeight
      ) {
        const z = zOrder || 0;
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
      const { id: bestFgId, views: bestFgViews } = bestFg;
      if (localY <= bestEffTop + TAB_HEADER_HEIGHT) {
        const viewCount = bestFgViews.length;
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
        out.groupId = bestFgId;
        out.tabInsertIndex = insertIdx;

        const indicatorLeft = Math.min(
          bestEffLeft + bestEffWidth - 8,
          bestEffLeft + 44 + insertIdx * approxTabWidth
        );
        previewRect.top = bestEffTop + 4;
        previewRect.left = indicatorLeft;
        previewRect.width = 4;
        previewRect.height = TAB_HEADER_HEIGHT - 8;
        return out;
      }

      if (bestFgId !== sourceGroupId) {
        out.kind = 'floating-group';
        out.groupId = bestFgId;
        out.zone = 'center';
        previewRect.top = bestEffTop;
        previewRect.left = bestEffLeft;
        previewRect.width = bestEffWidth;
        previewRect.height = bestEffHeight;
      }
      return out;
    }
  }

  // Two-pass scan tests overlay edge drawers (pass 0) ahead of tiled grid groups (pass 1)
  for (let pass = 0; pass < 2; pass++) {
    const matchDrawer = pass === 0;
    for (const gId in groupRects) {
      const {
        drawer,
        collapsed,
        width: gWidth,
        height: gHeight,
        left: gLeft,
        top: gTop,
        node
      } = groupRects[gId];
      if (Boolean(drawer) !== matchDrawer) continue;
      if (collapsed || gWidth <= 1 || gHeight <= 1) continue;
      if (
        localX >= gLeft &&
        localX <= gLeft + gWidth &&
        localY >= gTop &&
        localY <= gTop + gHeight
      ) {
        const { locked, edgeBar, showHeader, views } = node;
        if (locked || edgeBar) {
          return writeTearOffFloatPreview(
            out,
            localX,
            localY,
            containerWidth,
            containerHeight
          );
        }

        const hasHeader = showHeader !== false;

        if (hasHeader && localY <= gTop + TAB_HEADER_HEIGHT) {
          const viewCount = views.length;
          const approxTabWidth = 128;
          const offsetX = Math.max(0, localX - gLeft - 6);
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
            gLeft + gWidth - 8,
            gLeft + 6 + insertIdx * approxTabWidth
          );
          previewRect.top = gTop + 4;
          previewRect.left = indicatorLeft;
          previewRect.width = 4;
          previewRect.height = TAB_HEADER_HEIGHT - 8;
          return out;
        }

        const headerOffset = hasHeader ? TAB_HEADER_HEIGHT : 0;
        const bodyTop = gTop + headerOffset;
        const bodyHeight = Math.max(1, gHeight - headerOffset);
        const relX = (localX - gLeft) / gWidth;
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

        if (zone === 'center') {
          previewRect.top = gTop;
          previewRect.left = gLeft;
          previewRect.width = gWidth;
          previewRect.height = gHeight;
        } else if (zone === 'left') {
          previewRect.top = gTop;
          previewRect.left = gLeft;
          previewRect.width = Math.round(gWidth * 0.5);
          previewRect.height = gHeight;
        } else if (zone === 'right') {
          const halfW = Math.round(gWidth * 0.5);
          previewRect.top = gTop;
          previewRect.left = gLeft + gWidth - halfW;
          previewRect.width = halfW;
          previewRect.height = gHeight;
        } else if (zone === 'top') {
          previewRect.top = gTop;
          previewRect.left = gLeft;
          previewRect.width = gWidth;
          previewRect.height = Math.round(gHeight * 0.5);
        } else {
          const halfH = Math.round(gHeight * 0.5);
          previewRect.top = gTop + gHeight - halfH;
          previewRect.left = gLeft;
          previewRect.width = gWidth;
          previewRect.height = halfH;
        }
        return out;
      }
    }
  }

  return out;
}
