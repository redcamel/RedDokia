import type {
  DockHitTarget,
  DockZone,
  EdgeSlot,
  GroupGeometry,
  Rect,
  RedDokiaFloatingGroup
} from '../types';
import { TAB_HEADER_HEIGHT } from './geometrySolver';

/**
 * 탭 드래그 중 pointermove 고빈도 실행 구간에서 힙 할당을 방지하기 위한 재사용 히트 타겟 생성기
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
 * 포인터 좌표(컨테이너 상대 좌표)를 기반으로
 * 1) `Alt` 키 스냅 우회 플로팅 (`tear-off-float`)
 * 2) 5-Corner Edge 슬롯 (`edge-slot`)
 * 3) 스테이지 외부 드래그 Tear-Off 플로팅 (`tear-off-float`)
 * 4) 워크벤치 최외곽 전체 분할 영역 (`root-zone`)
 * 5) 상단 플로팅 창 병합 영역 (`floating-group`, `zOrder` 최상단 우선)
 * 6) 오버레이 Slide-Over 드로어 그룹 (`drawer: true`, `z-28` 우선) 및 일반 그리드 그룹(`z-10`)의
 *    탭 헤더 순서 삽입 (`tab-bar`) 또는 내부 5-Zone 도킹 영역 (`group-zone`)
 * 을 Zero-Allocation으로 계산합니다.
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
  forceTearOffFloat = false
): DockHitTarget {
  const out = resetHitBuffer(targetBuffer);

  // SPEC 36 & SPEC 46: 개별 탭 또는 그룹 통째 드래그 중 Alt 키 홀드(forceTearOffFloat) 시 모든 스냅을 우회하고 즉시 Tear-Off Float 모드로 전환
  if (forceTearOffFloat) {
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
    } else if (edgeHoverSlot === 'bottom') {
      const h = Math.min(220, Math.round(containerHeight * 0.32));
      out.previewRect.top = containerHeight - h;
      out.previewRect.left = 0;
      out.previewRect.width = containerWidth;
      out.previewRect.height = h;
    }
    return out;
  }

  // SPEC 36 & SPEC 46: 포인터가 스테이지 영역 바깥으로 벗어난 경우, 개별 탭 또는 그룹 통째 드래그 모두 Tear-Off Float로 판정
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

  // 2순위: 컨테이너 최외곽 경계 진입 시 워크벤치 전체 폭/높이 분할(root-zone) 판별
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

  // 3순위: 개별 탭 드래그 시 떠 있는 플로팅 창(`floating-group` 및 플로팅 `tab-bar` 순서 변경) 히트 판별 (최상위 zOrder 우선, SPEC 43 & SPEC 56: Roll-up/Maximize 실효 경계 반영)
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
      // 플로팅 창 상단 탭 바 영역 진입 시 동일 플로팅 창 내 탭 순서 변경 또는 타 플로팅 창 특정 인덱스 삽입(tab-bar) 판별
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

  // SPEC 37: Z-Order 2-Pass 스캔 — Pass 0: Slide-Over Drawer 오버레이 그룹(z-28) 우선 검사 → Pass 1: 일반 그리드 그룹(z-10) 검사
  for (let pass = 0; pass < 2; pass++) {
    const matchDrawer = pass === 0;
    for (const gId in groupRects) {
      const g = groupRects[gId];
      if (Boolean(g.drawer) !== matchDrawer) continue;
      if (g.collapsed || g.width <= 1 || g.height <= 1) continue;
      if (g.node.locked) continue;

      if (
        localX >= g.left &&
        localX <= g.left + g.width &&
        localY >= g.top &&
        localY <= g.top + g.height
      ) {
        const hasHeader = g.node.showHeader !== false;
        // 그룹 상단 탭 헤더 영역 진입 시 탭 순서 삽입(tab-bar) 판별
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
