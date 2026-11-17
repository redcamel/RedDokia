import type { RedDokiaSlotRenderProps } from 'reddokia';

/**
 * [EN] Custom TopBar left-side component (`topBar.renderLeft`) toggling the left sidebar column.
 * [KO] 상단바 좌측 슬롯(`topBar.renderLeft`)에서 좌측 사이드바를 열고 닫는 컴포넌트입니다.
 */
export default function TopBarLeft({ controller }: RedDokiaSlotRenderProps) {
  return (
    <button type="button" onClick={() => controller.toggleLeftColumn()}>
      Toggle Sidebar
    </button>
  );
}
