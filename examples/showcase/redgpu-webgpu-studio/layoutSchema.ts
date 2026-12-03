import type { RedDokiaLayoutSchema } from 'reddokia';
import StatusBarTelemetry from './react/StatusBarTelemetry';
import TopBarActions from './react/TopBarActions';

/**
 * [EN] WebGPU 3D studio layout with a TopBar (`Grid` / `Axis` actions), center WebGPU 3D Viewport, right-top Mesh Inspector (`Geometry` / `Material` tabs), right-bottom Light Inspector, and bottom StatusBar.
 * [KO] 상단바(TopBar 우측 `Grid` / `Axis` 토글), 중앙 WebGPU 3D 뷰포트, 우측 상단 Mesh 인스펙터(`Geometry` / `Material` 탭), 우측 하단 Light 인스펙터, 하단 상태바로 구성된 3D 스튜디오 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] TopBar displaying studio brand, title, and right-side Grid / Axis toggle buttons.
  // [KO] 스튜디오 로고·타이틀과 우측 Grid / Axis 토글 버튼(`right`)을 표시하는 상단바입니다.
  topBar: {
    logoText: 'REDGPU',
    title: '3D Studio',
    badge: 'WebGPU',
    right: TopBarActions,
  },
  // [EN] Center protected stage hosting the live RedGPU WebGPU canvas.
  // [KO] 실제 RedGPU WebGPU 캔버스를 호스팅하는 중앙 메인 스테이지입니다.
  contents: ['webgpu-viewport'],
  // [EN] Right-top EdgeBar hosting the Mesh Inspector (with internal Geometry & Material tabs).
  // [KO] 내부 Geometry · Material 탭을 포함한 Mesh 인스펙터를 담는 우측 상단 에지바입니다.
  rightTopEdgeBar: {
    children: ['mesh-inspector'],
    size: 245,
    minSize: 205,
  },
  // [EN] Right-bottom EdgeBar hosting DirectionalLight controls (starts collapsed).
  // [KO] DirectionalLight 컨트롤을 담는 우측 하단 에지바입니다 (초기 접힘 상태).
  rightBottomEdgeBar: {
    children: ['light-inspector'],
    collapsed: true,
    size: 245,
    minSize: 180,
  },
  // [EN] Bottom StatusBar with custom `right` slot displaying live WebGPU 0-Unmount telemetry & frame counter.
  // [KO] 우측 커스텀 슬롯(`right`)에 실시간 WebGPU 0-Unmount 텔레메트리와 프레임 카운터를 표시하는 하단 상태바입니다.
  statusBar: {
    right: StatusBarTelemetry,
  },
};
