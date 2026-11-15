import { RedDokia } from 'reddokia/react';
import { step28LayoutSchema } from '../../layoutSchema';
import { step28ViewsSchema } from './viewsSchema';

/**
 * [EN] Automatically collapses sidebars when the viewport narrows (`responsiveCollapse`).
 * [KO] 화면 폭이 좁아지면 우측 → 좌측 → 하단 순서로 사이드바를 자동 접어 중앙 영역을 보호합니다.
 */
export function Step28ResponsiveCollapseExample() {
  return (
    <RedDokia
      views={step28ViewsSchema}
      defaultLayout={step28LayoutSchema}
      responsiveCollapse
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step28ResponsiveCollapseExample;
