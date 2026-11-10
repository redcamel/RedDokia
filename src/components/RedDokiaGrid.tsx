import { forwardRef } from 'react';
import { RedDokiaController, RedDokiaWorkbenchProps } from '../types';
import { RedDokiaWorkbench } from './RedDokiaWorkbench';

/**
 * Props for the {@link RedDokiaGrid} component, identical to {@link RedDokiaWorkbenchProps} except outer shell chrome defaults to `false`.
 * @ko 상·하단 바 및 좌·우 사이드 레일 표시 여부의 기본값만 `false`로 설정된 {@link RedDokiaGrid} 전용 속성 타입입니다.
 */
export type RedDokiaGridProps = Omit<
  RedDokiaWorkbenchProps,
  'showTopBar' | 'showEdgeBars' | 'showStatusBar'
> & {
  showTopBar?: boolean;
  showEdgeBars?: boolean;
  showStatusBar?: boolean;
};

/**
 * Headless-by-default docking grid canvas with shell chrome disabled unless explicitly enabled.
 * @ko 상·하단 바 및 외곽 레일 크롬을 기본 비활성화한 임베딩용 순수 도킹 그리드 캔버스 컴포넌트입니다.
 *
 * @remarks
 * Ideal for embedding RedDokia inside an existing host application header or dashboard shell.
 * @ko @remarks
 * 기존 호스트 애플리케이션의 자체 헤더나 대시보드 내부에 도킹 영역만 삽입할 때 적합합니다.
 */
export const RedDokiaGrid = forwardRef<RedDokiaController, RedDokiaGridProps>(
  function RedDokiaGrid(
    {
      showTopBar = false,
      showEdgeBars = false,
      showStatusBar = false,
      ...restProps
    },
    ref
  ) {
    return (
      <RedDokiaWorkbench
        ref={ref}
        showTopBar={showTopBar}
        showEdgeBars={showEdgeBars}
        showStatusBar={showStatusBar}
        {...restProps}
      />
    );
  }
);
