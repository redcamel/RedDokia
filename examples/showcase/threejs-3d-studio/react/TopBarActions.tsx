import type { RedDokiaSlotRenderProps } from 'reddokia/react';
import '../threejsStudio.css';
import { updateStudioState, useStudioState } from '../studioState';

/**
 * [EN] Custom TopBar right-side slot (`topBar.right`) providing 1-click `Grid` and `Axis` toggles for the Three.js stage.
 * [KO] 상단바 우측 슬롯(`topBar.right`)에서 Three.js 스테이지의 `Grid`(GridHelper)와 `Axis`(AxesHelper)를 토글하는 컴포넌트입니다.
 */
export default function TopBarActions(
  _props: RedDokiaSlotRenderProps
) {
  const studio = useStudioState();

  return (
    <div className="tj-topbar-actions">
      {/* [EN] Toggle button for Three.js floor GridHelper */}
      {/* [KO] Three.js 바닥 그리드(GridHelper) 표시 토글 버튼 */}
      <button
        type="button"
        className={`tj-toolbar-toggle${
          studio.showGrid ? ' tj-toolbar-toggle--grid-active' : ''
        }`}
        onClick={() => updateStudioState({ showGrid: !studio.showGrid })}
      >
        <span
          className={`tj-toolbar-dot${
            studio.showGrid ? ' tj-toolbar-dot--grid' : ''
          }`}
        />
        Grid
      </button>

      {/* [EN] Toggle button for Three.js XYZ AxesHelper */}
      {/* [KO] Three.js XYZ 축 기즈모(AxesHelper) 표시 토글 버튼 */}
      <button
        type="button"
        className={`tj-toolbar-toggle${
          studio.showAxis ? ' tj-toolbar-toggle--axis-active' : ''
        }`}
        onClick={() => updateStudioState({ showAxis: !studio.showAxis })}
      >
        <span
          className={`tj-toolbar-dot${
            studio.showAxis ? ' tj-toolbar-dot--axis' : ''
          }`}
        />
        Axis
      </button>
    </div>
  );
}
