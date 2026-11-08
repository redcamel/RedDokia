import React from 'react';

export interface DockCompassOverlayProps {
  /** 대상 그룹 중앙에 표시되는 5-Zone 도킹 나침반 클러스터 DOM Ref */
  compassClusterDomRef: React.MutableRefObject<HTMLDivElement | null>;
  /** 스테이지 4방향 최외곽 Root-Edge 도킹 필(Pill) 컨테이너 DOM Ref */
  compassRootDomRef: React.MutableRefObject<HTMLDivElement | null>;
  /** 탭 바 드래그 시 탭 사이 삽입 위치를 가리키는 전용 수직 핀(Vertical Pin) DOM Ref */
  tabInsertPinDomRef: React.MutableRefObject<HTMLDivElement | null>;
}

/**
 * SPEC 32: Visual 5-Zone Dock Compass HUD & Dedicated Tab Insertion Pin
 * - 드래그 중 대상 그룹 중앙에 직관적인 5-Zone(상/하/좌/우/중앙) 글래스모픽 나침반 가이드를 표시합니다.
 * - 스테이지 4방향 최외곽에 Root-Edge 분할 인디케이터 필을 표시합니다.
 * - 탭 바 순서 변경 시 영역 프리뷰 박스와 분리된 전용 수직 삽입 핀(`tabInsertPinDomRef`)을 표시합니다.
 */
export const DockCompassOverlay: React.FC<DockCompassOverlayProps> = ({
  compassClusterDomRef,
  compassRootDomRef,
  tabInsertPinDomRef
}) => {
  return (
    <>
      {/* 전용 탭 삽입 수직 핀 (Vertical Tab Insertion Pin, z-45) */}
      <div
        ref={tabInsertPinDomRef}
        style={{ display: 'none', position: 'absolute', zIndex: 45 }}
        className="rd-tab-insert-pin pointer-events-none w-[3px] rounded-full bg-[var(--rd-accent-teal)] shadow-[0_0_10px_var(--rd-accent-teal)]"
      >
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--rd-accent-teal)] shadow-[0_0_6px_var(--rd-accent-teal)]" />
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--rd-accent-teal)] shadow-[0_0_6px_var(--rd-accent-teal)]" />
      </div>

      {/* 대상 그룹 중앙 5-Zone Visual Dock Compass 클러스터 (z-45) */}
      <div
        ref={compassClusterDomRef}
        data-active-zone="none"
        style={{ display: 'none', position: 'absolute', zIndex: 45 }}
        className="rd-dock-compass pointer-events-none -translate-x-1/2 -translate-y-1/2 w-[104px] h-[104px] rounded-2xl ws-themed-popover border border-[var(--rd-border)]/80 shadow-2xl backdrop-blur-md p-2 grid grid-cols-3 grid-rows-3 gap-1.5 items-center justify-items-center"
      >
        <div />
        <div
          data-compass-cell="top"
          className="rd-compass-cell w-6 h-6 rounded-md border border-[var(--rd-border)] bg-[var(--rd-panel-bg)]/80 flex items-start justify-center p-1 transition-all duration-100"
        >
          <span className="w-full h-2 rounded-[2px] bg-[var(--rd-accent-teal)]/75" />
        </div>
        <div />

        <div
          data-compass-cell="left"
          className="rd-compass-cell w-6 h-6 rounded-md border border-[var(--rd-border)] bg-[var(--rd-panel-bg)]/80 flex items-center justify-start p-1 transition-all duration-100"
        >
          <span className="w-2 h-full rounded-[2px] bg-[var(--rd-accent-teal)]/75" />
        </div>
        <div
          data-compass-cell="center"
          className="rd-compass-cell w-7 h-7 rounded-md border border-[var(--rd-border)] bg-[var(--rd-panel-bg)]/80 flex items-center justify-center p-1 transition-all duration-100"
        >
          <span className="w-full h-full rounded-[2px] bg-[var(--rd-accent)]/75" />
        </div>
        <div
          data-compass-cell="right"
          className="rd-compass-cell w-6 h-6 rounded-md border border-[var(--rd-border)] bg-[var(--rd-panel-bg)]/80 flex items-center justify-end p-1 transition-all duration-100"
        >
          <span className="w-2 h-full rounded-[2px] bg-[var(--rd-accent-teal)]/75" />
        </div>

        <div />
        <div
          data-compass-cell="bottom"
          className="rd-compass-cell w-6 h-6 rounded-md border border-[var(--rd-border)] bg-[var(--rd-panel-bg)]/80 flex items-end justify-center p-1 transition-all duration-100"
        >
          <span className="w-full h-2 rounded-[2px] bg-[var(--rd-accent-teal)]/75" />
        </div>
        <div />
      </div>

      {/* 스테이지 4방향 최외곽 Root-Edge 도킹 인디케이터 필 (z-45) */}
      <div
        ref={compassRootDomRef}
        data-active-root-zone="none"
        style={{ display: 'none' }}
        className="rd-root-compass pointer-events-none absolute inset-0 z-45"
      >
        <div
          data-root-pill="top"
          className="rd-root-pill absolute top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-full ws-themed-popover border border-[var(--rd-border)] flex items-center justify-center transition-all duration-100"
        >
          <span className="w-7 h-1 rounded-full bg-[var(--rd-accent-teal)]/70" />
        </div>
        <div
          data-root-pill="bottom"
          className="rd-root-pill absolute bottom-2 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-full ws-themed-popover border border-[var(--rd-border)] flex items-center justify-center transition-all duration-100"
        >
          <span className="w-7 h-1 rounded-full bg-[var(--rd-accent-teal)]/70" />
        </div>
        <div
          data-root-pill="left"
          className="rd-root-pill absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-12 rounded-full ws-themed-popover border border-[var(--rd-border)] flex items-center justify-center transition-all duration-100"
        >
          <span className="w-1 h-7 rounded-full bg-[var(--rd-accent-teal)]/70" />
        </div>
        <div
          data-root-pill="right"
          className="rd-root-pill absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-12 rounded-full ws-themed-popover border border-[var(--rd-border)] flex items-center justify-center transition-all duration-100"
        >
          <span className="w-1 h-7 rounded-full bg-[var(--rd-accent-teal)]/70" />
        </div>
      </div>
    </>
  );
};
