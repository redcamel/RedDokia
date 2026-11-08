import React from 'react';
import type { SashGeometry, SashIntersectionGeometry } from '../types';

export interface SashLayerProps {
  /** 1차원 수평/수직 Sash 기하학 목록 */
  sashes: SashGeometry[];
  /** 2차원 직교 코너 교차점 핸들 기하학 목록 */
  intersections: SashIntersectionGeometry[];
  /** 1차원 Sash DOM Ref 맵 */
  sashDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  /** 2차원 Corner Sash DOM Ref 맵 */
  cornerSashDomRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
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
  onSashPointerDown,
  onSashKeyDown,
  onEqualizeSplit,
  onCornerSashPointerDown,
  onEqualizeCorner
}) => {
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
            onPointerDown={e => onSashPointerDown(e, sash)}
            onKeyDown={e => onSashKeyDown(e, sash)}
            onDoubleClick={() => onEqualizeSplit(sash.splitId)}
            title="드래그 또는 포커스 후 방향키(←/→/↑/↓)로 크기 조절 · 더블클릭/Enter로 균등 분할"
            style={{
              position: 'absolute',
              top: sash.rect.top,
              left: sash.rect.left,
              width: sash.rect.width,
              height: sash.rect.height
            }}
            className={`z-20 group/sash ${
              isHoriz ? 'cursor-col-resize' : 'cursor-row-resize'
            } flex items-center justify-center focus:outline-none`}
          >
            <div
              className={`${
                isHoriz ? 'w-1 h-full' : 'h-1 w-full'
              } bg-transparent group-hover/sash:bg-[var(--rd-accent)] group-focus/sash:bg-[var(--rd-accent-teal)] transition-colors duration-150 delay-0 group-hover/sash:delay-120 rounded-full flex items-center justify-center`}
            >
              <span
                className={`${
                  isHoriz ? 'w-1 h-6' : 'h-1 w-6'
                } rounded-full bg-white/0 group-hover/sash:bg-white/60 transition-opacity duration-150 delay-0 group-hover/sash:delay-120`}
              />
            </div>
          </div>
        );
      })}

      {intersections.map(corner => (
        <div
          key={corner.id}
          ref={el => {
            cornerSashDomRefs.current[corner.id] = el;
          }}
          onPointerDown={e => onCornerSashPointerDown(e, corner)}
          onDoubleClick={() => onEqualizeCorner(corner)}
          title="드래그하여 가로·세로 동시 리사이즈 (2D Corner) · 더블클릭하여 십자 균등 분할"
          style={{
            position: 'absolute',
            top: corner.rect.top,
            left: corner.rect.left,
            width: corner.rect.width,
            height: corner.rect.height,
            zIndex: 25
          }}
          className="group/corner cursor-move flex items-center justify-center"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-transparent group-hover/corner:bg-[var(--rd-accent-teal)] group-hover/corner:shadow-[0_0_8px_var(--rd-accent-teal)] transition-all duration-150 delay-0 group-hover/corner:delay-120" />
        </div>
      ))}
    </>
  );
};
