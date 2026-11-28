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
  // [EN] Handle native HTML5 drags and OS local file drops into any docking zone
  // [KO] 네이티브 HTML5 드래그와 OS 로컬 파일 드롭을 새 탭 스펙으로 변환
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

// [EN] Native HTML5 draggable chip that triggers `onExternalNativeDrop` on drop.
// [KO] 드롭 시 `onExternalNativeDrop`을 트리거하는 네이티브 HTML5 드래그 칩입니다.
const nativeChip = document.createElement('div');
nativeChip.draggable = true;
nativeChip.textContent = '📄 Asset_Scene.glb (onExternalNativeDrop)';
nativeChip.style.cssText =
  'cursor:grab;padding:4px 10px;border-radius:6px;border:1px dashed var(--rd-accent);font-size:14px;user-select:none;';
nativeChip.addEventListener('dragstart', (e) => {
  e.dataTransfer?.setData('text/plain', 'Asset_Scene.glb');
});
palette.appendChild(nativeChip);
