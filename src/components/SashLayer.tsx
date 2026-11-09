import React from 'react';
import type {
  RedDokiaLocaleStrings,
  SashGeometry,
  SashIntersectionGeometry
} from '../types';

export interface SashLayerProps {
  /** 1차원 수평/수직 Sash 기하학 목록 */
  sashes: SashGeometry[];
  /** 2차원 직교 코너 교차점 핸들 기하학 목록 */
  intersections: SashIntersectionGeometry[];
  /** 1차원 Sash DOM Ref 맵 */
  sashDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  /** 2차원 Corner Sash DOM Ref 맵 */
  cornerSashDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  /** 다국어 문자열 사전 */
  localeStrings?: RedDokiaLocaleStrings;
  /** 1차원 Sash 포인터 드래그 시작 핸들러 */
  onSashPointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    sash: SashGeometry
  ) => void;
  /** 1차원 Sash 키보드 방향키/Enter 핸들러 */
  onSashKeyDown: (
    e: React.KeyboardEvent<HTMLDivElement>,
    sash: SashGeometry
  ) => void;
  /** 1차원 Sash 더블클릭 균등 분할 핸들러 */
  onEqualizeSplit: (splitId: string) => void;
  /** 2차원 Corner Sash 포인터 드래그 시작 핸들러 */
  onCornerSashPointerDown: (
    e: React.PointerEvent<HTMLDivElement>,
    corner: SashIntersectionGeometry
  ) => void;
  /** 2차원 Corner Sash 더블클릭 십자 균등 분할 핸들러 */
  onEqualizeCorner: (corner: SashIntersectionGeometry) => void;
}

/**
 * SPEC 09, SPEC 21, SPEC 26, SPEC 31: 1차원 분할선(Sash) 및 2차원 코너 교차점(Corner Intersection) 전용 렌더링 레이어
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
