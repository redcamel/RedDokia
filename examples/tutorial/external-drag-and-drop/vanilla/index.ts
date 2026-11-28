import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;
container.style.cssText = 'width:100%;height:100%;display:flex;flex-direction:column;';

// [EN] Build an external widget palette above the RedDokia workspace host.
// [KO] RedDokia 워크스페이스 상단에 외부 위젯 드래그 팔레트를 구성합니다.
const palette = document.createElement('header');
palette.style.cssText =
  'display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:6px 10px;border-bottom:1px solid var(--rd-border);background:var(--rd-group-header-bg);';

const dockHost = document.createElement('div');
dockHost.style.cssText = 'flex:1;min-height:0;';
container.append(palette, dockHost);

let nextWidgetIndex = 2;

/**
 * [EN] Wires external palette pointer drags (`startExternalDrag`) in Vanilla TS.
 * [KO] Vanilla TS에서 외부 팔레트 포인터 드래그(`startExternalDrag`)를 연결합니다.
 */
export const dock = new RedDokia(dockHost, {
  views: viewsSchema,
  layout: layoutSchema,
});

// [EN] Pointer-drag chip calling `dock.startExternalDrag()` to show RedDokia docking guides.
// [KO] `dock.startExternalDrag()`를 호출해 RedDokia 도킹 가이드를 띄우는 포인터 드래그 칩입니다.
const chartChip = document.createElement('button');
chartChip.type = 'button';
chartChip.textContent = '⋮⋮ Chart Widget (startExternalDrag)';
chartChip.style.cursor = 'grab';
chartChip.addEventListener('pointerdown', (e) => {
  const widgetIndex = nextWidgetIndex++;
  dock.startExternalDrag(e, {
    viewId: `widget-drag-${widgetIndex}`,
    templateId: 'dropped-widget',
    title: `Chart Widget #${widgetIndex}`,
    params: {
      source: 'startExternalDrag',
      kind: 'Chart',
      label: `AnalyticsChart_${widgetIndex}`,
    },
  });
});
palette.appendChild(chartChip);
