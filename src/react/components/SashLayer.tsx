import React from 'react';
import type {
  RedDokiaLocaleStrings,
  SashGeometry,
  SashIntersectionGeometry
} from '../../core/types';

/**
 * Props for the {@link SashLayer} component.
 * @ko {@link SashLayer} 컴포넌트에 전달되는 속성 인터페이스입니다.
 */
export interface SashLayerProps {
  /**
   * Solved 1D horizontal and vertical split sash geometries.
   * @ko 레이아웃 솔버가 계산한 1차원 가로·세로 분할 구분선(Sash) 지오메트리 배열입니다.
   */
  sashes: SashGeometry[];
  /**
   * Solved 2D orthogonal sash intersection geometries for simultaneous two-axis resizing.
   * @ko 가로·세로 동시 리사이즈를 위해 계산된 2차원 직교 구분선 교차점 지오메트리 배열입니다.
   */
  intersections: SashIntersectionGeometry[];
  sashDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  cornerSashDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  localeStrings?: RedDokiaLocaleStrings;
  onSashPointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    sash: SashGeometry
  ) => void;
  onSashKeyDown: (
    e: React.KeyboardEvent<HTMLDivElement>,
    sash: SashGeometry
  ) => void;
  onEqualizeSplit: (splitId: string) => void;
  onCornerSashPointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    corner: SashIntersectionGeometry
  ) => void;
  onEqualizeCorner: (corner: SashIntersectionGeometry) => void;
}

/**
 * Renders interactive 1D split sashes and 2D corner intersection handles over the docking grid.
 * @ko 도킹 그리드 위에 1차원 분할 구분선(Sash)과 2차원 교차점(Corner Sash) 리사이즈 핸들을 렌더링하는 레이어 컴포넌트입니다.
 *
 * @remarks
 * Registers DOM element refs so {@link useSashResizeHandlers} can update sash positions directly during 120fps pointer drags without React re-renders.
 * @ko @remarks
 * {@link useSashResizeHandlers}가 고주사율 드래그 중 React 리렌더링 없이 구분선 위치를 직접 갱신할 수 있도록 각 핸들의 DOM ref를 등록합니다.
 *
 * @param props - Solved sash/intersection geometries, DOM ref maps, and pointer/keyboard callbacks.
 * @ko @param props - 계산된 구분선·교차점 지오메트리, DOM ref 맵 및 포인터·키보드 이벤트 핸들러 속성입니다.
 * @returns Fragment containing all sash and corner separator elements.
 * @ko @returns 모든 구분선 및 교차점 엘리먼트를 담은 React 프래그먼트를 반환합니다.
 */
export const SashLayer: React.FC<SashLayerProps> = ({
  sashes,
  intersections,
  sashDomRefs,
  cornerSashDomRefs,
  localeStrings,
  onSashPointerDown,
  onSashKeyDown,
  onEqualizeSplit,
  onCornerSashPointerDown,
  onEqualizeCorner
}) => {
  const bindDragHighlight = (el: HTMLElement) => {
    el.setAttribute('data-dragging', 'true');
    const clear = () => {
      el.removeAttribute('data-dragging');
      window.removeEventListener('pointerup', clear);
      window.removeEventListener('pointercancel', clear);
    };
    window.addEventListener('pointerup', clear);
    window.addEventListener('pointercancel', clear);
  };

  return (
    <>
      {sashes.map(sash => {
        const isHoriz = sash.orientation === 'horizontal';
        return (
          <div
            key={sash.id}
            role="separator"
            tabIndex={0}
            aria-orientation={sash.orientation}
            aria-label={`Resize ${sash.beforeId} and ${sash.afterId}`}
            ref={el => {
              sashDomRefs.current[sash.id] = el;
            }}
            onPointerDown={e => {
              bindDragHighlight(e.currentTarget);
              onSashPointerDown(e, sash);
            }}
            onKeyDown={e => onSashKeyDown(e, sash)}
            onDoubleClick={() => onEqualizeSplit(sash.splitId)}
            title={
              localeStrings?.sashResizeTooltip ||
              '드래그 또는 포커스 후 방향키(←/→/↑/↓)로 크기 조절 · 더블클릭/Enter로 균등 분할'
            }
            style={{
              position: 'absolute',
              top: sash.rect.top,
              left: sash.rect.left,
              width: sash.rect.width,
              height: sash.rect.height
            }}
            className={`rd-sash ${isHoriz ? 'rd-sash--horiz' : 'rd-sash--vert'}`}
          >
            <div className="rd-sash__line">
              <span className="rd-sash__grip" />
            </div>
          </div>
        );
      })}

      {intersections.map(corner => (
        <div
          key={corner.id}
          role="separator"
          tabIndex={0}
          aria-label={`Resize corner ${corner.id}`}
          ref={el => {
            cornerSashDomRefs.current[corner.id] = el;
          }}
          onPointerDown={e => {
            bindDragHighlight(e.currentTarget);
            onCornerSashPointerDown(e, corner);
          }}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              onEqualizeCorner(corner);
            }
          }}
          onDoubleClick={() => onEqualizeCorner(corner)}
          title={
            localeStrings?.cornerSashResizeTooltip ||
            '드래그하여 가로·세로 동시 리사이즈 (2D Corner) · 더블클릭하여 십자 균등 분할'
          }
          style={{
            position: 'absolute',
            top: corner.rect.top,
            left: corner.rect.left,
            width: corner.rect.width,
            height: corner.rect.height,
            zIndex: 25
          }}
          className="rd-corner-sash"
        >
          <div className="rd-corner-sash__dot" />
        </div>
      ))}
    </>
  );
};
