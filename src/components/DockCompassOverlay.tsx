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
 */
export const DockCompassOverlay: React.FC<DockCompassOverlayProps> = ({
  compassClusterDomRef,
  compassRootDomRef,
  tabInsertPinDomRef
}) => {
  return (
    <>
      {/* 전용 탭 삽입 수직 핀 (Vertical Tab Insertion Pin, z-210) */}
      <div
        ref={tabInsertPinDomRef}
        style={{ display: 'none', position: 'absolute', zIndex: 210 }}
        className="rd-tab-insert-pin"
      >
        <span className="rd-tab-insert-pin__cap rd-tab-insert-pin__cap--top" />
        <span className="rd-tab-insert-pin__cap rd-tab-insert-pin__cap--bottom" />
      </div>

      {/* 대상 그룹 중앙 5-Zone Visual Dock Compass 클러스터 (z-210) */}
      <div
        ref={compassClusterDomRef}
        data-active-zone="none"
        style={{ display: 'none', position: 'absolute', zIndex: 210 }}
        className="rd-dock-compass ws-themed-popover"
      >
        <div />
        <div
          data-compass-cell="top"
          className="rd-compass-cell rd-compass-cell--top"
        >
          <span className="rd-compass-cell__bar-h" />
        </div>
        <div />

        <div
          data-compass-cell="left"
          className="rd-compass-cell rd-compass-cell--left"
        >
          <span className="rd-compass-cell__bar-v" />
        </div>
        <div
          data-compass-cell="center"
          className="rd-compass-cell rd-compass-cell--center"
        >
          <span className="rd-compass-cell__bar-center" />
        </div>
        <div
          data-compass-cell="right"
          className="rd-compass-cell rd-compass-cell--right"
        >
          <span className="rd-compass-cell__bar-v" />
        </div>

        <div />
        <div
          data-compass-cell="bottom"
          className="rd-compass-cell rd-compass-cell--bottom"
        >
          <span className="rd-compass-cell__bar-h" />
        </div>
        <div />
      </div>

      {/* 스테이지 4방향 최외곽 Root-Edge 도킹 인디케이터 필 (z-45) */}
      <div
        ref={compassRootDomRef}
        data-active-root-zone="none"
        style={{ display: 'none' }}
        className="rd-root-compass"
      >
        <div
          data-root-pill="top"
          className="rd-root-pill rd-root-pill--top ws-themed-popover"
        >
          <span className="rd-root-pill__bar-h" />
        </div>
        <div
          data-root-pill="bottom"
          className="rd-root-pill rd-root-pill--bottom ws-themed-popover"
        >
          <span className="rd-root-pill__bar-h" />
        </div>
        <div
          data-root-pill="left"
          className="rd-root-pill rd-root-pill--left ws-themed-popover"
        >
          <span className="rd-root-pill__bar-v" />
        </div>
        <div
          data-root-pill="right"
          className="rd-root-pill rd-root-pill--right ws-themed-popover"
        >
          <span className="rd-root-pill__bar-v" />
        </div>
      </div>
    </>
  );
};
