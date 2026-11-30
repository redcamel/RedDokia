import type { RedDokiaSlotRenderProps } from 'reddokia/react';
import '../redgpuStudio.css';
import { updateStudioState, useStudioState } from '../studioState';

/**
 * [EN] Custom TopBar right-side slot (`topBar.right`) providing 1-click `Grid` and `Axis` toggles for the RedGPU View3D stage.
 * [KO] 상단바 우측 슬롯(`topBar.right`)에서 RedGPU View3D 스테이지의 `Grid`(그리드)와 `Axis`(축 기즈모)를 토글하는 컴포넌트입니다.
 */
export default function TopBarActions(
  _props: RedDokiaSlotRenderProps
) {
  const studio = useStudioState();

  return (
    <div className="rg-topbar-actions">
      {/* [EN] Toggle button for RedGPU View3D floor grid (`view.grid`) */}
      {/* [KO] RedGPU View3D 바닥 그리드(`view.grid`) 표시 토글 버튼 */}
      <button
        type="button"
        className={`rg-toolbar-toggle${
          studio.showGrid ? ' rg-toolbar-toggle--grid-active' : ''
        }`}
        onClick={() => updateStudioState({ showGrid: !studio.showGrid })}
      >
        <span
          className={`rg-toolbar-dot${
            studio.showGrid ? ' rg-toolbar-dot--grid' : ''
          }`}
        />
        Grid
      </button>

      {/* [EN] Toggle button for RedGPU View3D XYZ axis gizmo (`view.axis`) */}
      {/* [KO] RedGPU View3D XYZ 축 기즈모(`view.axis`) 표시 토글 버튼 */}
      <button
        type="button"
        className={`rg-toolbar-toggle${
          studio.showAxis ? ' rg-toolbar-toggle--axis-active' : ''
        }`}
        onClick={() => updateStudioState({ showAxis: !studio.showAxis })}
      >
        <span
          className={`rg-toolbar-dot${
            studio.showAxis ? ' rg-toolbar-dot--axis' : ''
          }`}
        />
        Axis
      </button>
    </div>
  );
}
