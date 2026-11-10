import React from 'react';

/**
 * Props for the {@link DockCompassOverlay} component.
 * @ko {@link DockCompassOverlay} 컴포넌트에 전달되는 속성 인터페이스입니다.
 */
export interface DockCompassOverlayProps {
  /**
   * Ref to the 5-zone (`top`, `bottom`, `left`, `right`, `center`) group docking compass element.
   * @ko 대상 그룹 중앙에 표시되는 5방향(`top`, `bottom`, `left`, `right`, `center`) 도킹 나침반 엘리먼트 ref입니다.
   */
  compassClusterDomRef: React.MutableRefObject<HTMLDivElement | null>;
  /**
   * Ref to the 4-edge root perimeter docking compass container element.
   * @ko 워크벤치 최외곽 4방향 루트 분할 도킹 인디케이터 컨테이너 ref입니다.
   */
  compassRootDomRef: React.MutableRefObject<HTMLDivElement | null>;
  /**
   * Ref to the vertical hairline pin shown between tabs during tab-bar insertion drags.
   * @ko 탭 바 순서 변경 및 삽입 드래그 시 탭 사이에 표시되는 수직 삽입 핀 엘리먼트 ref입니다.
   */
  tabInsertPinDomRef: React.MutableRefObject<HTMLDivElement | null>;
}

/**
 * Renders hidden-by-default DOM overlay indicators for tab insertion pins, 5-zone group docking compasses, and 4-edge root split targets.
 * @ko 탭 삽입 위치 핀, 5방향 그룹 도킹 나침반 및 4방향 최외곽 루트 분할 가이드를 렌더링하는 오버레이 컴포넌트입니다.
 *
 * @remarks
 * Visibility, coordinates, and `data-active-zone` attributes are driven imperatively by {@link useDockDragSession} during active pointer drags to avoid React re-renders.
 * @ko @remarks
 * 드래그 중 React 리렌더링을 일으키지 않도록 표시 여부, 좌표 및 `data-active-zone` 속성은 {@link useDockDragSession}에서 직접 DOM 조작으로 제어됩니다.
 *
 * @param props - Mutable DOM refs wired to the drag-session controller.
 * @ko @param props - 드래그 세션 컨트롤러와 연결되는 가변 DOM ref 속성입니다.
 * @returns Fragment containing the tab insert pin, group compass, and root compass elements.
 * @ko @returns 탭 삽입 핀, 그룹 나침반, 루트 나침반 엘리먼트를 담은 프래그먼트를 반환합니다.
 */
export const DockCompassOverlay: React.FC<DockCompassOverlayProps> = ({
  compassClusterDomRef,
  compassRootDomRef,
  tabInsertPinDomRef
}) => {
  return (
    <>

      <div
        ref={tabInsertPinDomRef}
        style={{ display: 'none', position: 'absolute', zIndex: 210 }}
        className="rd-tab-insert-pin"
      >
        <span className="rd-tab-insert-pin__cap rd-tab-insert-pin__cap--top" />
        <span className="rd-tab-insert-pin__cap rd-tab-insert-pin__cap--bottom" />
      </div>

      <div
        ref={compassClusterDomRef}
        data-active-zone="none"
        style={{ display: 'none', position: 'absolute', zIndex: 210 }}
        className="rd-dock-compass"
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

      <div
        ref={compassRootDomRef}
        data-active-root-zone="none"
        style={{ display: 'none' }}
        className="rd-root-compass"
      >
        <div
          data-root-pill="top"
          className="rd-root-pill rd-root-pill--top"
        >
          <span className="rd-root-pill__bar-h" />
        </div>
        <div
          data-root-pill="bottom"
          className="rd-root-pill rd-root-pill--bottom"
        >
          <span className="rd-root-pill__bar-h" />
        </div>
        <div
          data-root-pill="left"
          className="rd-root-pill rd-root-pill--left"
        >
          <span className="rd-root-pill__bar-v" />
        </div>
        <div
          data-root-pill="right"
          className="rd-root-pill rd-root-pill--right"
        >
          <span className="rd-root-pill__bar-v" />
        </div>
      </div>
    </>
  );
};
