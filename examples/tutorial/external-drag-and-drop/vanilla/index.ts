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
 * [EN] Wires external palette pointer drags (`startExternalDrag`) and HTML5 / OS native file drops (`onExternalNativeDrop`) in Vanilla JS.
 * [KO] Vanilla JS에서 외부 팔레트 포인터 드래그(`startExternalDrag`)와 HTML5 / OS 로컬 파일 드롭(`onExternalNativeDrop`)을 연결합니다.
 */
export const dock = new RedDokia(dockHost, {
  views: viewsSchema,
  layout: layoutSchema,
  onExternalNativeDrop({ files, dataTransfer }) {
    const widgetIndex = nextWidgetIndex++;
    if (files.length > 0) {
      return files.map((file, fileIdx) => ({
        viewId: `native-file-${widgetIndex}-${fileIdx}`,
        templateId: 'dropped-widget',
        title: file.name,
        params: {
          source: 'OS File Drop',
          kind: file.type || 'application/octet-stream',
          label: file.name,
          sizeKb: Math.max(1, Math.round(file.size / 1024)),
        },
      }));
    }
    const label =
      dataTransfer?.getData('text/plain') || `NativeAsset_${widgetIndex}`;
    return {
      viewId: `native-asset-${widgetIndex}`,
      templateId: 'dropped-widget',
      title: `${label} #${widgetIndex}`,
      params: {
        source: 'HTML5 Drag & Drop',
        kind: 'Asset',
        label,
      },
    };
  },
});

// [EN] Bind pointer-down handlers to start an interactive dock drag (`startExternalDrag`) from external palette chips.
// [KO] 외부 팔레트 버튼의 `pointerdown`에서 `startExternalDrag`를 호출해 도킹 드래그를 시작합니다.
const addExternalDragChip = (
  buttonLabel: string,
  kind: 'Chart' | 'Telemetry',
  idPrefix: string,
  titlePrefix: string,
  labelPrefix: string
) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = buttonLabel;
  btn.style.cursor = 'grab';
  btn.addEventListener('pointerdown', (e) => {
    const widgetIndex = nextWidgetIndex++;
    dock.startExternalDrag(e, {
      viewId: `${idPrefix}-${widgetIndex}`,
      templateId: 'dropped-widget',
      title: `${titlePrefix} #${widgetIndex}`,
      params: {
        source: 'startExternalDrag',
        kind,
        label: `${labelPrefix}_${widgetIndex}`,
      },
    });
  });
  palette.appendChild(btn);
};

addExternalDragChip(
  '⋮⋮ Drag Widget: Chart',
  'Chart',
  'widget-drag',
  'Dragged Widget',
  'AnalyticsChart'
);
addExternalDragChip(
  '⋮⋮ Drag Widget: Telemetry',
  'Telemetry',
  'telemetry-drag',
  'Telemetry',
  'NodeMetrics'
);

// [EN] Native HTML5 draggable chip that triggers `onExternalNativeDrop` on drop.
// [KO] 드롭 시 `onExternalNativeDrop`을 트리거하는 네이티브 HTML5 드래그 칩입니다.
const nativeChip = document.createElement('div');
nativeChip.draggable = true;
nativeChip.textContent = '📄 Drop File / Asset';
nativeChip.style.cssText =
  'cursor:grab;padding:4px 10px;border-radius:6px;border:1px dashed var(--rd-accent);font-size:12px;user-select:none;';
nativeChip.addEventListener('dragstart', (e) => {
  e.dataTransfer?.setData('text/plain', 'Asset_Scene.glb');
});
palette.appendChild(nativeChip);
